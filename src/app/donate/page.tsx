import { InformationPage } from "@/components/pages/information-page";
import { informationPages } from "@/data/pages";
import type { Metadata } from "next";
import Image from "next/image";
import DonationForm from "@/components/donations/donation-form";






export const metadata: Metadata = {
  title: "Donate | AISVIP",
  description:
    "Support AISVIP's humanitarian and community development programmes. Make a secure one-time or monthly donation.",
  openGraph: {
    title: "Support AISVIP",
    description:
      "Your generosity can change lives. Support vulnerable communities through AISVIP.",
    images: ["/images/donation-hero.png"],
  },
};

export default function DonatePage() {
  return (
    <main>
      {/* Donation Hero */}
      <section className="relative isolate flex min-h-[420px] items-end overflow-hidden bg-[#173c2c] md:min-h-[500px]">
        <Image
          src="/images/donation-hero.png"
          alt="Community members participating in a humanitarian programme"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102e21]/90 via-[#102e21]/50 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-32 md:pb-20">
          <div className="max-w-2xl text-white">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-200">
              Your Support. Their Hope.
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">
              Be the reason
              <br />
              someone smiles again.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/90 md:text-lg">
              Your generosity helps us protect vulnerable people,
              empower communities and create opportunities for a better future.
            </p>
          </div>
        </div>
      </section>

      <DonationForm />

      {/* Trust message */}
      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-[#173c2c] md:text-3xl">
            Every act of kindness makes a difference.
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            We are committed to responsible stewardship, transparency
            and accountability in the delivery of our programmes.
            Thank you for standing with the communities we serve.
          </p>
        </div>
      </section>
    </main>
  );
}
