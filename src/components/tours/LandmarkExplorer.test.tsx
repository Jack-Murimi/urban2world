import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LANDMARK_CHAPTERS } from '@/data/tours';
import { BookingProvider } from '@/components/booking/BookingContext';
import { LandmarkExplorer } from './LandmarkExplorer';

vi.mock('@/components/three/ThreeCanvases', () => ({
  NairobiRoute3DCanvas: () => <div data-testid="route-canvas" />,
}));

function renderExplorer(chapters = LANDMARK_CHAPTERS.slice(0, 3)) {
  return render(
    <BookingProvider>
      <LandmarkExplorer chapters={chapters} />
    </BookingProvider>
  );
}

describe('LandmarkExplorer', () => {
  it('renders a useful empty state', () => {
    renderExplorer([]);
    expect(screen.getByRole('status')).toHaveTextContent(
      'No landmark chapters are available yet.'
    );
  });

  it('supports arrow, Home, and End keys with one active tab stop', () => {
    renderExplorer();
    const tabs = screen.getAllByRole('tab');

    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('tabindex', '0');
    expect(tabs[1]).toHaveAttribute('tabindex', '-1');

    tabs[0].focus();
    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });

    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveAttribute(
      'aria-labelledby',
      tabs[1].id
    );
    expect(screen.getByText('Uhuru Park Sanctuary')).toBeInTheDocument();

    fireEvent.keyDown(tabs[1], { key: 'End' });
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[2]).toHaveFocus();

    fireEvent.keyDown(tabs[2], { key: 'Home' });
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveFocus();
  });

  it('connects the historical-story disclosure to its region', async () => {
    const user = userEvent.setup();
    renderExplorer();
    const button = screen.getByRole('button', {
      name: 'Read the full historical story',
    });

    expect(button).toHaveAttribute('aria-expanded', 'false');
    await user.click(button);

    expect(button).toHaveAttribute('aria-expanded', 'true');
    const panelId = button.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    expect(document.getElementById(panelId ?? '')).toHaveAttribute(
      'aria-labelledby',
      button.id
    );
  });

  it('labels reused images as illustrative with accurate alt text', async () => {
    const user = userEvent.setup();
    renderExplorer();

    await user.click(screen.getByRole('tab', { name: /Kipande House/ }));

    const chapter = LANDMARK_CHAPTERS.find(
      (item) => item.id === 'kipande-house'
    );
    expect(chapter).toBeDefined();
    expect(screen.getByText(chapter?.imageCaption ?? '')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: chapter?.imageAlt ?? '' })
    ).toBeInTheDocument();
  });
});
