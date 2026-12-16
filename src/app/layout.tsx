import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer/footer";
import { siteSettings } from "@/data/site";
import { UserPreferencesProvider } from "@/components/accessibility/user-preferences-provider";
import { navigationItems } from "@/components/navigation";
import MegaMenu from "@/components/MegaMenu";
import Image from "next/image";
import Marquee from "@/components/marquee/PartnerMarquee";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: `${siteSettings.shortName} | ${siteSettings.tagline}`,
    template: `%s | ${siteSettings.shortName}`
  },
  description: siteSettings.description,
  applicationName: siteSettings.shortName
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${manrope.variable} min-h-screen antialiased`}>
        <UserPreferencesProvider>
        <a
          href="#main-content"
          className="sr-only z-[1100] rounded-md bg-white px-4 py-3 text-[#173D2E] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        
    <MegaMenu
  logo={
    <div className="w-full max-w-[170px]">
      <Image
        src="/images/logo.png"
        alt="Emeka Anaebonam Foundation"
        width={170}
        height={58}
        priority
        sizes="(max-width: 640px) 120px, 170px"
        className="block h-auto w-full object-contain"
      />
    </div>
  }
  items={navigationItems}
  giftsHref="/gifts"
  donateHref="/donate"
  headerHeight={82}
/>
        <main className="mt-14" id="main-content" tabIndex={-1}>{children}</main>
        
        <section className="py-8">
  <div className="mx-auto max-w-7xl px-4">
    <div className="flex items-center gap-5">
      <div className="h-px flex-1 bg-green-900/30"></div>
      <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-green-900">
        Partners
      </h2>
      <div className="h-px flex-1 bg-green-900/30"></div>
    </div>
  </div>
</section>
        <Marquee />
        <Footer /> 
        </UserPreferencesProvider>
      </body>
    </html>
  );
}
