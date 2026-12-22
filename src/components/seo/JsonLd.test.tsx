import React from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SAFARI_PACKAGES } from '@/data/safaris';
import { getOrganizationSchema, getSafariSchema, JsonLd } from './JsonLd';

describe('JsonLd', () => {
  it('escapes script-closing characters in serialized data', () => {
    const { container } = render(
      <JsonLd data={{ name: '</script><script>alert(1)</script>' }} />
    );
    const script = container.querySelector('script');

    expect(script?.textContent).toContain('\\u003c/script>');
    expect(script?.textContent).not.toContain('</script>');
  });

  it('describes East and Southern African countries served without inventing a precise pin', () => {
    const schema = getOrganizationSchema();
    const organization = schema['@graph'][0];

    expect(organization.areaServed).toEqual(
      expect.arrayContaining([
        { '@type': 'Country', name: 'Kenya' },
        { '@type': 'Country', name: 'Uganda' },
        { '@type': 'Country', name: 'South Africa' },
      ])
    );
    expect(organization).not.toHaveProperty('geo');
  });

  it('emits valid TouristTrip schema with starting USD offer', () => {
    const safari = SAFARI_PACKAGES[0];
    const schema = getSafariSchema(safari);

    expect(schema.offers).toMatchObject({
      price: safari.priceUsdFrom,
      priceCurrency: 'USD',
    });
    expect(schema.provider['@id']).toContain('#organization');
  });
});
