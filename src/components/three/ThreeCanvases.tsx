'use client';

import dynamic from 'next/dynamic';

export const NairobiKicc3DCanvas = dynamic(
  () => import('./NairobiKicc3D').then((m) => m.NairobiKicc3D),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-full w-full animate-pulse rounded-3xl border border-amber-400/15 bg-stone-900/40"
        aria-hidden="true"
      />
    ),
  }
);

export const NairobiRoute3DCanvas = dynamic(
  () => import('./NairobiRoute3D').then((m) => m.NairobiRoute3D),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-full w-full animate-pulse rounded-2xl border border-amber-400/15 bg-stone-900/40"
        aria-hidden="true"
      />
    ),
  }
);

export const MatatuSculpture3DCanvas = dynamic(
  () => import('./MatatuSculpture3D').then((m) => m.MatatuSculpture3D),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-full w-full animate-pulse rounded-2xl border border-amber-400/15 bg-stone-900/40"
        aria-hidden="true"
      />
    ),
  }
);
