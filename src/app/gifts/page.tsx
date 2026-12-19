
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  GraduationCap,
  HandHeart,
  Heart,
  ShieldCheck,
  Sprout,
  Utensils,
} from "lucide-react";

import { giftsPageData } from "@/data/gifts/gifts.data";

import {
  BookOpen,
  Handshake,
  HeartPulse,
  Package,
  Shirt,
  Wrench,
} from "lucide-react";

const inKindIcons = {
  package: Package,
  shirt: Shirt,
  "book-open": BookOpen,
  "heart-pulse": HeartPulse,
  wrench: Wrench,
  handshake: Handshake,
};


const giftIcons = {
  utensils: Utensils,
  droplets: Droplets,
  "graduation-cap": GraduationCap,
  sprout: Sprout,
  "shield-check": ShieldCheck,
  "hand-heart": HandHeart,
};

export default function GiftsPage() {
  const data = giftsPageData;

  return (
    <main className="overflow-hidden bg-white text-gray-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123d2b] text-white">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#65a77a]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#65a77a]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-green-100">
              <Heart size={14} />
              {data.hero.eyebrow}
            </span>

            <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
              {data.hero.title}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              {data.hero.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={data.hero.primaryCta.href}
                className="inline-flex items-center gap-3 rounded-md bg-[#8fcf78] px-7 py-4 text-sm font-semibold text-[#123d2b] transition hover:bg-white"
              >
                {data.hero.primaryCta.label}
                <ArrowRight size={17} />
              </Link>

              <Link
                href={data.hero.secondaryCta.href}
                className="inline-flex items-center gap-3 rounded-md border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#123d2b]"
              >
                {data.hero.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-sm sm:p-9">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#8fcf78] text-[#123d2b]">
                <HandHeart size={34} />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-green-200">
                A gift of compassion
              </p>

              <h2 className="mt-3 text-3xl font-semibold leading-tight">
                Small acts of kindness can inspire great change.
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/75">
                Your support helps communities access opportunities,
                rebuild livelihoods and restore dignity.
              </p>

              <div className="mt-8 border-t border-white/20 pt-6">
                <p className="text-sm font-medium text-white/70">
                  Give with purpose. Support with compassion.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-4 -z-0 h-24 w-24 rounded-full border border-[#8fcf78]/40" />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#558d48]">
            {data.introduction.eyebrow}
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#183c2c] sm:text-4xl md:text-5xl">
            {data.introduction.title}
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
            {data.introduction.description}
          </p>
        </div>
      </section>

      {/* Gift categories */}
      <section className="bg-[#f6f8f4] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#558d48]">
                EXPLORE GIVING OPPORTUNITIES
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#183c2c] sm:text-4xl">
                Choose a gift that makes a difference.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-600">
              Explore the areas where your generosity can help AISVIP
              support vulnerable people and strengthen communities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.gifts.map((gift) => {
              const Icon =
                giftIcons[gift.icon as keyof typeof giftIcons];

              return (
                <article
                  key={gift.id}
                  className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#8fcf78] hover:shadow-xl sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#edf5e9] text-[#397d43] transition group-hover:bg-[#397d43] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-semibold tracking-widest text-gray-300">
                      {gift.number}
                    </span>
                  </div>

                  <p className="mt-7 text-xs font-bold uppercase tracking-[0.15em] text-[#558d48]">
                    {gift.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold leading-snug text-[#183c2c]">
                    {gift.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-gray-600">
                    {gift.description}
                  </p>

                  <div className="mt-7 border-t border-gray-100 pt-5">
                    <p className="mb-5 text-sm font-medium leading-6 text-gray-700">
                      {gift.impact}
                    </p>

                    <Link
                      href={gift.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#397d43] transition hover:gap-4"
                    >
                      Give towards this cause
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>




{/* In-Kind Gifts */}
<section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
  <div className="mx-auto max-w-7xl">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#558d48]">
        {data.inKindGifts.eyebrow}
      </p>

      <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#183c2c] sm:text-4xl md:text-5xl">
        {data.inKindGifts.title}
      </h2>

      <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
        {data.inKindGifts.description}
      </p>
    </div>

    <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {data.inKindGifts.categories.map((gift) => {
        const Icon =
          inKindIcons[gift.icon as keyof typeof inKindIcons];

        return (
          <article
            key={gift.id}
            className="flex h-full flex-col rounded-2xl border border-gray-200 bg-[#f9faf7] p-7 transition hover:-translate-y-1 hover:border-[#8fcf78] hover:shadow-lg sm:p-8"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#edf5e9] text-[#397d43]">
              <Icon size={27} strokeWidth={1.7} />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-[#183c2c]">
              {gift.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
              {gift.description}
            </p>
          </article>
        );
      })}
    </div>

    <div className="mt-12 rounded-2xl border border-[#dcebd6] bg-[#f3f8ef] p-6 sm:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <h3 className="text-xl font-semibold text-[#183c2c]">
            Have something else to contribute?
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            {data.inKindGifts.note}
          </p>
        </div>

        <Link
          href={data.inKindGifts.cta.href}
          className="inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-[#397d43] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#245c32]"
        >
          {data.inKindGifts.cta.label}
          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  </div>
</section>


      {/* How it works */}
      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#558d48]">
              {data.howItWorks.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#183c2c] sm:text-4xl">
              {data.howItWorks.title}
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {data.howItWorks.steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#edf5e9] text-xl font-bold text-[#397d43]">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#183c2c]">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-5 pb-20 sm:px-8 md:pb-28 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#123d2b] px-7 py-16 text-center text-white sm:px-12 md:py-20">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#8fcf78]/15 blur-3xl" />
          <div className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#8fcf78]/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-200">
              {data.closing.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              {data.closing.title}
            </h2>

            <p className="mt-6 text-base leading-8 text-white/75">
              {data.closing.description}
            </p>

            <Link
              href={data.closing.cta.href}
              className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#8fcf78] px-8 py-4 text-sm font-semibold text-[#123d2b] transition hover:bg-white"
            >
              {data.closing.cta.label}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
