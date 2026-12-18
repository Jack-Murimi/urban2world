import React from 'react';
import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Reveal } from './Reveal';

describe('Reveal', () => {
  it('keeps server-rendered content visible without hidden inline styles', () => {
    const html = renderToString(
      <Reveal>
        <p>Server-visible content</p>
      </Reveal>
    );

    expect(html).toContain('Server-visible content');
    expect(html).not.toContain('opacity:0');
    expect(html).not.toContain('translateY');
  });

  it('does not hide content when reduced motion is requested', () => {
    vi.mocked(window.matchMedia).mockImplementation(
      (query: string) =>
        ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as MediaQueryList
    );

    render(
      <Reveal>
        <p>Reduced-motion content</p>
      </Reveal>
    );

    const content = screen.getByText('Reduced-motion content');
    expect(content.parentElement).not.toHaveStyle({ opacity: 0 });
    expect(content.parentElement).not.toHaveAttribute('style');
  });
});
