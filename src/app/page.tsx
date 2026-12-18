import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Compass, HeartHandshake, MapPinned, Shield, Sparkles } from 'lucide-react';
import {
  EMOTIONAL_PILLARS,
  FAQS,
  LANDMARK_CHAPTERS,
  TOUR_EXPERIENCES,
  TRAVELER_OUTCOMES,
} from '@/data/tours';
import { IMAGE_CONTENT } from '@/data/imageContent';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { Reveal } from '@/components/motion/Reveal';
import { TiltCard } from '@/components/motion/TiltCard';
import {
  MatatuSculpture3DCanvas,
  NairobiKicc3DCanvas,
} from '@/components/three/ThreeCanvases';
import { LandmarkExplorer } from '@/components/tours/LandmarkExplorer';
import { PricingEstimator } from '@/components/booking/PricingEstimator';
import { FaqAccordion } from '@/components/tours/FaqAccordion';
import { BookButton } from '@/components/booking/BookButton';
import { getFaqSchema, JsonLd } from '@/components/seo/JsonLd';

export default function HomePage() {
  const directWhatsApp = buildWhatsAppUrl(
    'Hello Urban 2 World! I would love to experience Nairobi like a local.'
  );

  return (
    <>
      <JsonLd data={getFaqSchema()} />

      {/* 1. EMOTIONAL HERO + 3D KICC SCULPTURE */}
      <section className="relative overflow-hidden bg-[#0e0d0b] text-[#f6f1e7]">
        {/* Ambient skyline backdrop with guaranteed dark scrim */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={IMAGE_CONTENT.kiccSkyline.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0e0d0b]/85 via-[#0e0d0b]/75 to-[#0e0d0b]"
          />
        </div>

        <div className="bg-nairobi-grid relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="space-y-6 lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Local-Led Nairobi Walking &amp; Culture Experiences</span>
            </p>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Don’t Just Pass Through Nairobi. Feel Its Heartbeat.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
              Most visitors only glimpse Kenya’s capital behind taxi glass on the way to
              safari. Walk beside a trusted local guide instead—from 28-story KICC rooftop
              breezes and quiet Uhuru Park trees to freedom monuments and vibrant matatus—and
              leave feeling like Nairobi belongs to your story.
            </p>

            {/* Primary & Secondary CTAs visible immediately on mobile & desktop */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <BookButton label="Plan Your Walk" variant="primary" />
              <Link
                href="/tours"
                className="inline-flex items-center justify-center rounded-xl border border-stone-500/60 bg-stone-900/70 px-6 py-3.5 text-sm font-semibold text-stone-100 transition-colors hover:border-amber-400 hover:text-amber-300 sm:text-base"
              >
                Explore All Experiences
              </Link>
            </div>

            {/* Trust & Proof Points above the fold */}
            <div className="grid grid-cols-2 gap-3 border-t border-stone-800/90 pt-6 text-xs text-stone-300 sm:flex sm:flex-wrap sm:gap-6 sm:text-sm">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Daylight route planning</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>Local Kenyan storytellers</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPinned className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>From KSh 1,500 · Clear pricing</span>
              </div>
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-num col-span-2 whitespace-nowrap text-amber-300 underline underline-offset-4 hover:text-amber-200 sm:col-span-1"
              >
                WhatsApp: {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>

          {/* 3D Hero Architectural Sculpture */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto h-[320px] w-full max-w-md sm:h-[410px] lg:h-[460px]">
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-amber-500/15 blur-3xl"
              />
              <NairobiKicc3DCanvas />
            </div>
            <p className="mt-1 text-center text-xs text-stone-400">
              Stylized 3D KICC sketch · Decorative artwork
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE EMOTIONAL SHIFT: WHY WALK WITH A LOCAL */}
      <section className="bg-nairobi-grid-light bg-[#f6f1e7] py-16 text-stone-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-stone-300 shadow-xl">
                  <Image
                    src={IMAGE_CONTENT.localGuide.src}
                    alt={IMAGE_CONTENT.localGuide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs leading-relaxed text-stone-600">
                  {IMAGE_CONTENT.localGuide.caption}
                </figcaption>
              </figure>
            </Reveal>

            <div className="space-y-8 lg:col-span-7">
              <Reveal>
                <p className="text-sm font-semibold text-amber-800">
                  The Tourist Outcome
                </p>
                <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
                  What changes when someone who loves Nairobi walks beside you
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-700">
                  Travel isn’t measured by how many monuments you check off—it’s measured by
                  how deeply a place stays with you after you fly home.
                </p>
              </Reveal>

              <div className="grid gap-5 sm:grid-cols-3">
                {EMOTIONAL_PILLARS.map((pillar, i) => (
                  <Reveal
                    key={pillar.title}
                    delay={i * 0.08}
                    className="rounded-2xl border border-stone-300/80 bg-white p-5 shadow-xs"
                  >
                    <h3 className="text-lg font-bold text-stone-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      {pillar.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE SIGNATURE EXPERIENCES (EMOTION & OUTCOME CARDS) */}
      <section className="bg-[#ebe3d3] py-16 text-stone-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold text-amber-900">
              Choose How You Want to Feel Nairobi
            </p>
            <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
              Three experiences crafted for wonder, connection, and peace of mind
            </h2>
            <p className="mt-3 text-base text-stone-700">
              Start with the emotional journey you want most—open any tour page when you
              want stop-by-stop timelines and historical notes.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {TOUR_EXPERIENCES.map((tour) => (
              <TiltCard
                key={tour.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-stone-300/90 bg-white shadow-md"
              >
                <figure>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                    <Image
                      src={tour.heroImage}
                      alt={tour.heroAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 rounded-full bg-stone-950/80 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-xs">
                      {tour.duration}
                    </span>
                  </div>
                  <figcaption className="bg-stone-100 px-4 py-2 text-xs leading-relaxed text-stone-600">
                    {tour.heroImageCaption}
                  </figcaption>
                </figure>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-stone-900">
                        {tour.name}
                      </h3>
                      <p className="mt-2 text-base font-medium leading-snug text-stone-800">
                        {tour.emotionalHeadline}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-stone-600">
                      {tour.whatYouFeel}
                    </p>

                    <div className="rounded-2xl bg-[#f6f1e7] p-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-900">
                        What You Leave With
                      </p>
                      <ul className="space-y-1.5 text-sm text-stone-800">
                        {tour.whatYouLeaveWith.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 border-t border-stone-200 pt-4">
                    <BookButton
                      tourSlug={tour.slug}
                      label="Book This Experience"
                      variant="dark"
                      className="w-full"
                    />
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="inline-flex items-center justify-center rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:border-amber-700 hover:text-amber-900"
                    >
                      Read Story &amp; Route Details
                    </Link>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D NAIROBI WALKING ROUTE EXPLORER */}
      <section className="bg-[#0e0d0b] py-16 text-[#f6f1e7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold text-amber-400">
              Your Story Across 9 Landmarks
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Explore the footsteps before you arrive
            </h2>
            <p className="mt-3 text-base text-stone-300">
              Every monument on our route carries a feeling first—how it makes you pause,
              breathe, or see Kenya anew. Expand any stop’s historical backstory whenever
              curiosity strikes.
            </p>
          </Reveal>

          <LandmarkExplorer chapters={LANDMARK_CHAPTERS} />
        </div>
      </section>

      {/* 5. MATATU CULTURE 3D + PHOTOGRAPHY SPOTLIGHT */}
      <section className="bg-[#171512] py-16 text-[#f6f1e7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Signature Cultural Spotlight</span>
              </p>

              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Inside Nairobi’s Matatu Culture—Zero Guesswork, Pure Energy
              </h2>

              <p className="text-base leading-relaxed text-stone-200">
                From the outside, Nairobi’s custom-painted matatus look like rolling bursts
                of street art and bass. With an Urban 2 World host, you don’t just film
                them from a sidewalk—we plan the route and stops in advance and brief you
                before departure, then introduce the artwork and music up close.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-4">
                  <h3 className="text-base font-bold text-amber-300">
                    Guide-Selected Daylight Routes
                  </h3>
                  <p className="mt-1 text-sm text-stone-300">
                    Trusted stops and daylight timing chosen specifically for relaxed
                    traveler comfort.
                  </p>
                </div>
                <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-4">
                  <h3 className="text-base font-bold text-emerald-300">
                    Art &amp; Music Decoded
                  </h3>
                  <p className="mt-1 text-sm text-stone-300">
                    Learn the graffiti iconography, Kenyan slang, and street creativity
                    behind each ride.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <BookButton
                  tourSlug="nairobi-matatu-culture"
                  label="Book Matatu Experience"
                  variant="primary"
                />
                <Link
                  href="/tours/nairobi-matatu-culture"
                  className="inline-flex items-center justify-center rounded-xl border border-stone-600 px-5 py-3.5 text-sm font-semibold text-stone-200 hover:border-amber-400 hover:text-amber-300"
                >
                  Explore Matatu Details
                </Link>
              </div>
            </div>

            <div className="grid gap-5 lg:col-span-6">
              <figure>
                <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-stone-700/80 shadow-2xl">
                  <Image
                    src={IMAGE_CONTENT.matatu.src}
                    alt={IMAGE_CONTENT.matatu.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-2 text-xs leading-relaxed text-stone-400">
                  {IMAGE_CONTENT.matatu.caption}
                </figcaption>
              </figure>
              <div className="rounded-3xl border border-stone-800 bg-[#0e0d0b] p-4">
                <div className="h-[220px] w-full">
                  <MatatuSculpture3DCanvas />
                </div>
                <p className="mt-1 text-center text-xs text-stone-400">
                  Stylized 3D matatu sketch · Decorative artwork
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW TRAVELERS FEEL: BEFORE & AFTER OUTCOMES */}
      <section className="bg-[#f6f1e7] py-16 text-stone-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold text-amber-800">
              Illustrative Planning Scenarios
            </p>
            <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
              What a guided day in Nairobi can look like
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              These examples explain possible itineraries and intended outcomes. They are
              not verified customer testimonials or reviews.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TRAVELER_OUTCOMES.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-3xl border border-stone-300/80 bg-white p-6 shadow-xs"
              >
                <div className="space-y-4">
                  <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                    {story.travelerType}
                  </span>
                  <p className="text-sm text-stone-600">{story.beforeFeeling}</p>
                  <p className="text-sm leading-relaxed text-stone-800">
                    <strong className="font-semibold text-stone-950">The shift: </strong>
                    {story.momentOfShift}
                  </p>
                </div>
                <p className="mt-5 border-t border-stone-200 pt-4 font-serif text-base font-medium text-emerald-900">
                  {story.afterOutcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRANSPARENT PRICING & INSTANT ESTIMATOR */}
      <section id="pricing" className="bg-[#ebe3d3] py-16 text-stone-900 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold text-amber-900">
              Simple, Honest Rates in KSh
            </p>
            <h2 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
              Calculate your walk in seconds—confirm when you’re ready
            </h2>
            <p className="mt-3 text-base text-stone-700">
              Rates for Kenyan citizens, students, international guests, seniors, and
              families. Venue tickets, transport, and personal expenses are separate.
            </p>
          </Reveal>

          <PricingEstimator />
        </div>
      </section>

      {/* 8. OBJECTION HANDLING / FAQS */}
      <section className="bg-[#f6f1e7] py-16 text-stone-900 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Questions Travelers Ask Before Walking With Us
            </h2>
            <p className="mt-2 text-base text-stone-700">
              Everything you want to know about safety, entrance tickets, timing, and what
              to bring.
            </p>
          </Reveal>

          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* 9. FINAL EMOTIONAL INVITATION */}
      <section className="bg-[#0e0d0b] py-16 text-[#f6f1e7] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-5xl">
            Ready to remember Nairobi by how it made you feel?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-stone-300 sm:text-lg">
            Send a quick message on WhatsApp or build your group estimate—we’ll reply with
            availability, your meeting pin, and any attraction ticket tips before you step
            out.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <BookButton label="Build Your Walk & Message Us" variant="primary" />
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-stone-600 px-6 py-3.5 text-sm font-semibold text-stone-100 hover:border-amber-400 hover:text-amber-300 sm:text-base"
            >
              Chat Directly on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
