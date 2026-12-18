export interface SceneRuntime {
  renderAfterResize: () => void;
  refreshStatic: () => void;
  destroy: () => void;
}

interface SceneRuntimeOptions {
  container: HTMLElement;
  renderAnimatedFrame: (elapsedSeconds: number) => void;
  renderStaticFrame: () => void;
}

export function createSceneRuntime({
  container,
  renderAnimatedFrame,
  renderStaticFrame,
}: SceneRuntimeOptions): SceneRuntime {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = motionQuery.matches;
  let isVisible = false;
  let destroyed = false;
  let rafId: number | null = null;
  let elapsedSeconds = 0;
  let lastFrameTime = 0;

  const stopAnimation = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const animate = (time: number) => {
    rafId = null;
    if (
      destroyed ||
      prefersReduced ||
      !isVisible ||
      document.hidden
    ) {
      return;
    }

    const delta = Math.min(
      0.1,
      Math.max(0, (time - lastFrameTime) / 1000)
    );
    lastFrameTime = time;
    elapsedSeconds += delta;
    renderAnimatedFrame(elapsedSeconds);
    if (!destroyed) {
      rafId = requestAnimationFrame(animate);
    }
  };

  const startAnimation = () => {
    if (
      destroyed ||
      prefersReduced ||
      !isVisible ||
      document.hidden ||
      rafId !== null
    ) {
      return;
    }

    lastFrameTime = performance.now();
    rafId = requestAnimationFrame(animate);
  };

  const syncPlayback = () => {
    if (prefersReduced) {
      stopAnimation();
      if (isVisible && !document.hidden) renderStaticFrame();
      return;
    }

    if (isVisible && !document.hidden) {
      startAnimation();
    } else {
      stopAnimation();
    }
  };

  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          ([entry]) => {
            isVisible = entry?.isIntersecting ?? false;
            syncPlayback();
          },
          { threshold: 0.05 }
        )
      : null;

  const handleVisibilityChange = () => syncPlayback();
  const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
    prefersReduced = event.matches;
    syncPlayback();
  };

  observer?.observe(container);
  if (!observer) isVisible = true;

  document.addEventListener('visibilitychange', handleVisibilityChange);
  motionQuery.addEventListener('change', handleMotionPreferenceChange);
  syncPlayback();

  return {
    renderAfterResize: () => {
      if (!destroyed && prefersReduced && isVisible && !document.hidden) {
        renderStaticFrame();
      }
    },
    refreshStatic: () => {
      if (!destroyed && prefersReduced && isVisible && !document.hidden) {
        renderStaticFrame();
      }
    },
    destroy: () => {
      destroyed = true;
      stopAnimation();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener(
        'change',
        handleMotionPreferenceChange
      );
    },
  };
}
