import Link from "next/link";
import { siteSettings } from "@/data/site";
import { Container } from "@/components/layout/container";
import AccessibilityWidget1 from "@/components/AccessibilityWidget1";


import Image from "next/image";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  HeartHandshake,
  LockKeyhole,
} from "lucide-react";

import { footerData } from "@/data/footer-data";

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
  twitter: Twitter,
};


export function Footer() {
  const {
    brand,
    aboutLinks,
    exploreLinks,
    socialLinks,
    legalLinks,
    copyright,
    admin,
  } = footerData;
  return (
    <>
     <footer className="bg-[#073D2B] text-white">

      {/* ROW ONE: MAIN FOOTER */}
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-[35%_repeat(3,minmax(0,1fr))] md:gap-8 lg:gap-12">

          {/* COLUMN ONE: BRAND INFORMATION */}
          <div className="hidden md:block md:pr-5">
             

            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-3"
              aria-label="AISVIP homepage"
            >
              <Image
                src={'/images/logo-white.png'}
                alt="AISVIP logo"
                width={65}
                height={65}
                className="h-14 w-14 object-contain"
              />

              <div>
                <h2 className="text-xl font-bold tracking-wide">
                  AISVIP
                </h2>
                <p className="text-xs text-green-200">
                  NIGERIA
                </p>
              </div>
            </Link>

            <p className="mb-7 max-w-sm text-sm leading-7 text-green-100/75">
              {brand.description}
            </p>

            <div className="space-y-4 text-sm text-green-100/80">

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-green-300" />
                <span>{brand.address}</span>
              </div>

              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail size={18} className="shrink-0 text-green-300" />
                {brand.email}
              </a>

              <a
                href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone size={18} className="shrink-0 text-green-300" />
                {brand.phone}
              </a>

            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-green-300 transition hover:gap-3 hover:text-white"
            >
              Learn more about us
              <ArrowRight size={16} />
            </Link>

          </div>

          {/* COLUMN TWO: ABOUT */}
          <div>
            <h3 className="mb-7 text-base font-bold tracking-wide">
              About AISVIP
            </h3>

            <ul className="space-y-4">
              {aboutLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-green-100/75 transition hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-green-400 opacity-0 transition group-hover:opacity-100" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN THREE: EXPLORE */}
          <div>
            <h3 className="mb-7 text-base font-bold tracking-wide">
              Explore
            </h3>

            <ul className="space-y-4">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-green-100/75 transition hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-green-400 opacity-0 transition group-hover:opacity-100" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN FOUR: SOCIALS AND NEWSLETTER */}
          <div>
            <h3 className="mb-5 text-base font-bold tracking-wide">
              Connect With Us
            </h3>

            <p className="mb-5 text-sm leading-6 text-green-100/75">
              Follow our work and stay connected with our latest
              humanitarian activities and community initiatives.
            </p>

            {/* SOCIAL ICONS */}
            <div className="mb-9 flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow AISVIP on ${social.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-green-300/25 bg-white/5 text-green-100 transition duration-300 hover:-translate-y-1 hover:border-green-300 hover:bg-green-400 hover:text-[#073D2B]"
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </a>
                );
              })}
            </div>

            {/* NEWSLETTER */}
            <div>
              <h4 className="mb-2 text-sm font-semibold">
                Stay Informed
              </h4>

              <p className="mb-4 text-xs leading-6 text-green-100/65">
                Subscribe to receive our latest news, updates and
                opportunities to support our work.
              </p>

              <form
                action="/api/newsletter"
                method="POST"
                className="flex w-full items-stretch overflow-hidden rounded-lg border border-green-200/20 bg-white"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Your email address
                </label>

                <input
                  id="footer-email"
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  required
                  className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex shrink-0 items-center justify-center bg-green-500 px-4 text-white transition hover:bg-green-600"
                >
                  <ArrowRight size={19} />
                </button>
              </form>

              <p className="mt-3 flex items-center gap-1.5 text-[11px] text-green-100/50">
                <ShieldCheck size={13} />
                Your information is safe with us.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* ROW TWO: LEGAL LINKS */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10">

          <nav
            aria-label="Legal and policy links"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:justify-start lg:gap-x-8"
          >
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-green-100/65 transition hover:text-white sm:text-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>

        </div>
      </div>

      {/* ROW THREE: COPYRIGHT AND ADMIN */}
      <div className="border-t border-white/10 bg-[#052F22]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-6 sm:px-8 md:flex-row lg:px-10">

          <p className="text-center text-xs leading-6 text-green-100/60 md:text-left">
            © {copyright.year} {copyright.text}. All rights reserved.
          </p>

          <Link
            href={admin.href}
            className="inline-flex items-center gap-2 rounded-full border border-green-200/20 px-4 py-2 text-xs font-medium text-green-100/75 transition hover:border-green-300 hover:bg-green-400/10 hover:text-white"
          >
            <LockKeyhole size={14} />
            {admin.label}
          </Link>

        </div>
      </div>

    </footer>
    <AccessibilityWidget1 />
    </>
  );
}
