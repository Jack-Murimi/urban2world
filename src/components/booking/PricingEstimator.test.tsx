import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { TOUR_DISCLAIMER, TOUR_EXPERIENCES } from '@/data/tours';
import { CUSTOM_TIME_VALUE } from '@/lib/booking';
import { PricingEstimator } from './PricingEstimator';

describe('PricingEstimator', () => {
  it('shows the selected tour’s own inclusions and disclaimer', () => {
    render(<PricingEstimator initialSlug="nairobi-matatu-culture" />);

    expect(
      screen.getByText('Guide-selected matatu route with a pre-ride safety briefing')
    ).toBeInTheDocument();
    expect(screen.getByText(/Standard local matatu fare/)).toBeInTheDocument();
    expect(screen.queryByText(TOUR_DISCLAIMER)).not.toBeInTheDocument();
  });

  it('disables confirmation for an empty group instead of sending a free request', async () => {
    const user = userEvent.setup();
    render(<PricingEstimator />);
    const decrease = screen.getByRole('button', {
      name: 'Decrease International Visitors count',
    });

    await user.click(decrease);
    await user.click(decrease);

    expect(await screen.findByText('Select at least one guest.')).toBeVisible();
    expect(
      screen.getByRole('button', { name: 'Complete Details to Continue' })
    ).toBeDisabled();
    expect(
      screen.queryByRole('link', { name: 'Confirm on WhatsApp' })
    ).not.toBeInTheDocument();
    expect(screen.getByText('KSh 0')).toBeInTheDocument();
  });

  it('requires a paying adult for under-6 children and then enables a valid request', async () => {
    const user = userEvent.setup();
    render(<PricingEstimator />);
    const decreaseVisitors = screen.getByRole('button', {
      name: 'Decrease International Visitors count',
    });

    await user.click(decreaseVisitors);
    await user.click(decreaseVisitors);
    await user.click(
      screen.getByRole('button', { name: 'Increase Children Under 6 count' })
    );

    expect(
      await screen.findByText(
        'Children under 6 must be accompanied by a paying adult.'
      )
    ).toBeVisible();

    await user.click(
      screen.getByRole('button', { name: 'Increase Kenyan Citizens count' })
    );

    const confirmation = screen.getByRole('link', {
      name: 'Confirm on WhatsApp',
    });
    expect(confirmation).toBeEnabled();
    const message = decodeURIComponent(
      confirmation.getAttribute('href')?.split('?text=')[1] ?? ''
    );
    expect(message).toContain('1 × Kenyan Citizens (KSh 1,500)');
    expect(message).toContain('1 × Children Under 6 (Free)');
    expect(message).toContain('Estimated Guide Total: KSh 1,500');
  });

  it('collects and includes a real custom start time', async () => {
    const user = userEvent.setup();
    render(<PricingEstimator />);

    await user.selectOptions(
      screen.getByLabelText('Preferred Start Window'),
      CUSTOM_TIME_VALUE
    );

    expect(
      screen.getByRole('button', { name: 'Complete Details to Continue' })
    ).toBeDisabled();
    const input = screen.getByLabelText('Custom Start Time');
    fireEvent.change(input, { target: { value: '14:30' } });

    const confirmation = await screen.findByRole('link', {
      name: 'Confirm on WhatsApp',
    });
    expect(
      decodeURIComponent(confirmation.getAttribute('href') ?? '')
    ).toContain('Custom time (14:30)');
  });

  it('uses unique IDs when page and modal estimators are mounted together', () => {
    render(
      <>
        <PricingEstimator />
        <PricingEstimator compact />
      </>
    );

    const ids = Array.from(document.querySelectorAll('[id]')).map(
      (element) => element.id
    );
    expect(new Set(ids).size).toBe(ids.length);
    expect(screen.getAllByLabelText(/Choose Your Nairobi Experience/)).toHaveLength(
      2
    );
  });

  it('disables the increment button at the documented tier limit', () => {
    render(<PricingEstimator />);
    const increase = screen.getByRole('button', {
      name: 'Increase International Visitors count',
    });

    for (let index = 2; index < 20; index += 1) {
      fireEvent.click(increase);
    }

    expect(increase).toBeDisabled();
    expect(screen.getByLabelText('International Visitors quantity')).toHaveTextContent(
      '20'
    );
  });

  it('falls back to a valid tour for an unknown initial slug', () => {
    render(<PricingEstimator initialSlug="not-a-tour" />);
    expect(screen.getByLabelText(/Choose Your Nairobi Experience/)).toHaveValue(
      TOUR_EXPERIENCES[0].slug
    );
  });
});
