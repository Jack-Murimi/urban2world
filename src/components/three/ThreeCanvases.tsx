'use client';

import React, {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import dynamic from 'next/dynamic';

function CanvasPlaceholder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`h-full w-full animate-pulse border border-[#B89B72]/20 bg-[#1A1A1A]/40 ${className}`}
      aria-hidden="true"
    />
  );
}

function LazyMount({
  children,
  placeholderClassName,
}: {
  children: ReactNode;
  placeholderClassName?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!('IntersectionObserver' in window)) {
      const fallbackFrame = requestAnimationFrame(() => setShouldRender(true));
      return () => cancelAnimationFrame(fallbackFrame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShouldRender(true);
        observer.disconnect();
      },
      { rootMargin: '400px 0px', threshold: 0.01 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full">
      {shouldRender ? (
        children
      ) : (
        <CanvasPlaceholder className={placeholderClassName} />
      )}
    </div>
  );
}

const NairobiKicc3DLoader = dynamic(
  () => import('./NairobiKicc3D').then((module) => module.NairobiKicc3D),
  {
    ssr: false,
    loading: () => <CanvasPlaceholder className="rounded-3xl" />,
  }
);

const NairobiRoute3DLoader = dynamic(
  () => import('./NairobiRoute3D').then((module) => module.NairobiRoute3D),
  {
    ssr: false,
    loading: () => <CanvasPlaceholder className="rounded-2xl" />,
  }
);

const MatatuSculpture3DLoader = dynamic(
  () =>
    import('./MatatuSculpture3D').then(
      (module) => module.MatatuSculpture3D
    ),
  {
    ssr: false,
    loading: () => <CanvasPlaceholder className="rounded-2xl" />,
  }
);

export function NairobiKicc3DCanvas(
  props: ComponentProps<typeof NairobiKicc3DLoader>
) {
  return (
    <LazyMount placeholderClassName="rounded-3xl">
      <NairobiKicc3DLoader {...props} />
    </LazyMount>
  );
}

export function NairobiRoute3DCanvas(
  props: ComponentProps<typeof NairobiRoute3DLoader>
) {
  return (
    <LazyMount placeholderClassName="rounded-2xl">
      <NairobiRoute3DLoader {...props} />
    </LazyMount>
  );
}

export function MatatuSculpture3DCanvas(
  props: ComponentProps<typeof MatatuSculpture3DLoader>
) {
  return (
    <LazyMount placeholderClassName="rounded-2xl">
      <MatatuSculpture3DLoader {...props} />
    </LazyMount>
  );
}
