import React from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TOUR_EXPERIENCES } from '@/data/tours';
import { getOrganizationSchema, getTourSchema, JsonLd } from './JsonLd';

describe('JsonLd', () => {
  it('escapes script-closing characters in serialized data', () => {
    const { container } = render(
      <JsonLd data={{ name: '</script><script>alert(1)</script>' }} />
    );
    const script = container.querySelector('script');

    expect(script?.textContent).toContain('\\u003c/script>');
    expect(script?.textContent).not.toContain('</script>');
  });

  it('describes the service area without inventing a precise business pin', () => {
    const schema = getOrganizationSchema();
    const organization = schema['@graph'][0];

    expect(organization).toMatchObject({
      areaServed: { '@type': 'City', name: 'Nairobi' },
    });
    expect(organization).not.toHaveProperty('geo');
  });

  it('uses only enabled paid tour offers and makes no availability claim', () => {
    const tour = {
      ...TOUR_EXPERIENCES[0],
      pricingTierIds: ['kenyan-citizen', 'child-under-6'],
    };
    const schema = getTourSchema(tour);

    expect(schema.offers).toHaveLength(1);
    expect(schema.offers[0]).toMatchObject({
      name: 'Kenyan Citizens',
      price: 1500,
      priceCurrency: 'KES',
    });
    expect(schema.offers[0]).not.toHaveProperty('availability');
    expect(schema.provider['@id']).toContain('#organization');
  });
});
