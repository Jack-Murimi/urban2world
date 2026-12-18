import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type Mock,
} from 'vitest';
import { createSceneRuntime, type SceneRuntime } from './sceneRuntime';

describe('createSceneRuntime', () => {
  let intersectionCallback: IntersectionObserverCallback;
  let motionListener: ((event: MediaQueryListEvent) => void) | undefined;
  let motionMatches = false;
  let documentHidden = false;
  let frameId = 0;
  let frames: Map<number, FrameRequestCallback>;
  let observeMock: ReturnType<typeof vi.fn>;
  let disconnectMock: ReturnType<typeof vi.fn>;
  let container: HTMLDivElement;
  let renderAnimatedFrame: Mock<(elapsedSeconds: number) => void>;
  let renderStaticFrame: Mock<() => void>;
  let runtimes: SceneRuntime[];

  beforeEach(() => {
    runtimes = [];
    frames = new Map();
    frameId = 0;
    motionMatches = false;
    motionListener = undefined;
    documentHidden = false;
    observeMock = vi.fn();
    disconnectMock = vi.fn();
    container = document.createElement('div');
    renderAnimatedFrame = vi.fn();
    renderStaticFrame = vi.fn();

    const motionQuery = {
      get matches() {
        return motionMatches;
      },
      media: '(prefers-reduced-motion: reduce)',
      addEventListener: vi.fn(
        (_type: string, listener: (event: MediaQueryListEvent) => void) => {
          motionListener = listener;
        }
      ),
      removeEventListener: vi.fn(),
    };
    vi.mocked(window.matchMedia).mockReturnValue(
      motionQuery as unknown as MediaQueryList
    );

    class IntersectionObserverMock {
      constructor(callback: IntersectionObserverCallback) {
        intersectionCallback = callback;
      }
      observe = observeMock;
      disconnect = disconnectMock;
      unobserve = vi.fn();
    }

    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: IntersectionObserverMock,
    });
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      get: () => documentHidden,
    });

    vi.stubGlobal(
      'requestAnimationFrame',
      vi.fn((callback: FrameRequestCallback) => {
        frameId += 1;
        frames.set(frameId, callback);
        return frameId;
      })
    );
    vi.stubGlobal(
      'cancelAnimationFrame',
      vi.fn((id: number) => {
        frames.delete(id);
      })
    );
  });

  afterEach(() => {
    runtimes.forEach((runtime) => runtime.destroy());
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function setVisible(isVisible: boolean) {
    intersectionCallback(
      [{ isIntersecting: isVisible } as IntersectionObserverEntry],
      {} as IntersectionObserver
    );
  }

  function runNextFrame() {
    const next = frames.entries().next().value as
      | [number, FrameRequestCallback]
      | undefined;
    if (!next) throw new Error('No animation frame scheduled');
    const [id, callback] = next;
    frames.delete(id);
    callback(performance.now() + 16);
  }

  function createRuntime() {
    const runtime = createSceneRuntime({
      container,
      renderAnimatedFrame: (elapsedSeconds) =>
        renderAnimatedFrame(elapsedSeconds),
      renderStaticFrame: () => renderStaticFrame(),
    });
    runtimes.push(runtime);
    return runtime;
  }

  it('starts only while visible and cancels pending work offscreen', () => {
    createRuntime();
    expect(requestAnimationFrame).not.toHaveBeenCalled();

    setVisible(true);
    expect(requestAnimationFrame).toHaveBeenCalledTimes(1);
    runNextFrame();
    expect(renderAnimatedFrame).toHaveBeenCalledTimes(1);
    expect(frames.size).toBe(1);

    setVisible(false);
    expect(frames.size).toBe(0);
    expect(renderAnimatedFrame).toHaveBeenCalledTimes(1);

    setVisible(true);
    expect(frames.size).toBe(1);
  });

  it('uses static redraws in reduced-motion mode without requesting frames', () => {
    motionMatches = true;
    const runtime = createRuntime();

    setVisible(true);
    expect(renderStaticFrame).toHaveBeenCalledTimes(1);
    expect(requestAnimationFrame).not.toHaveBeenCalled();

    runtime.refreshStatic();
    runtime.renderAfterResize();
    expect(renderStaticFrame).toHaveBeenCalledTimes(3);
    expect(renderAnimatedFrame).not.toHaveBeenCalled();

    runtime.destroy();
    runtime.refreshStatic();
    runtime.renderAfterResize();
    expect(renderStaticFrame).toHaveBeenCalledTimes(3);
  });

  it('responds to motion-preference changes in both directions', () => {
    const runtime = createRuntime();
    setVisible(true);
    expect(frames.size).toBe(1);

    motionMatches = true;
    motionListener?.({ matches: true } as MediaQueryListEvent);
    expect(frames.size).toBe(0);
    expect(renderStaticFrame).toHaveBeenCalledTimes(1);

    motionMatches = false;
    motionListener?.({ matches: false } as MediaQueryListEvent);
    expect(frames.size).toBe(1);
    runNextFrame();
    expect(renderAnimatedFrame).toHaveBeenCalledTimes(1);

    runtime.destroy();
  });

  it('pauses for a hidden document and cleans up all listeners', () => {
    documentHidden = true;
    const runtime = createRuntime();
    setVisible(true);
    expect(frames.size).toBe(0);

    documentHidden = false;
    document.dispatchEvent(new Event('visibilitychange'));
    expect(frames.size).toBe(1);

    runtime.destroy();
    expect(frames.size).toBe(0);
    expect(disconnectMock).toHaveBeenCalledTimes(1);

    const staticCalls = renderStaticFrame.mock.calls.length;
    runtime.refreshStatic();
    expect(renderStaticFrame.mock.calls.length).toBe(staticCalls);
  });
});
