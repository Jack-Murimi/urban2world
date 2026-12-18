import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BookingProvider, useBooking } from './BookingContext';
import { BookingModal } from './BookingModal';

function Harness() {
  const { openBooking } = useBooking();
  return (
    <>
      <button type="button" onClick={() => openBooking('nairobi-matatu-culture')}>
        Open booking
      </button>
      <BookingModal />
    </>
  );
}

function renderModal() {
  return render(
    <BookingProvider>
      <Harness />
    </BookingProvider>
  );
}

describe('BookingModal', () => {
  it('opens a labelled native modal dialog and locks body scrolling', async () => {
    const user = userEvent.setup();
    renderModal();

    await user.click(screen.getByRole('button', { name: 'Open booking' }));

    const dialog = screen.getByRole('dialog', {
      name: 'Plan Your Nairobi Walk',
    });
    expect(dialog).toBeVisible();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveFocus();
    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByLabelText(/Choose Your Nairobi Experience/)).toHaveValue(
      'nairobi-matatu-culture'
    );
  });

  it('closes on Escape and restores scrolling and trigger focus', async () => {
    const user = userEvent.setup();
    renderModal();
    const trigger = screen.getByRole('button', { name: 'Open booking' });

    await user.click(trigger);
    const dialog = screen.getByRole('dialog');
    fireEvent(dialog, new Event('cancel', { cancelable: true }));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe('');
    expect(trigger).toHaveFocus();
  });

  it('closes when the backdrop itself is clicked', async () => {
    const user = userEvent.setup();
    renderModal();

    await user.click(screen.getByRole('button', { name: 'Open booking' }));
    const dialog = screen.getByRole('dialog');
    fireEvent.click(dialog);

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
