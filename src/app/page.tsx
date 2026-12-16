import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PageContent } from "@/components/accessibility/page-content";
import HeroBanner from "@/components/sections/HeroBanner";
import { homepageHero } from "@/data/heroes";
import ProgrammesShowcase from "@/components/programmes/programmes-showcase";
import { RealLifeStories } from "@/components/home/real-life-stories";
import { ImpactSection } from "@/components/home/impact-section";
import { CoreMessage } from "@/components/home/core-message";
import ImageContentGrid from "@/components/ImageContentGrid";
import InfiniteFadeCarousel from "@/components/InfiniteFadeCarousel";

export default function HomePage() {
  return (<>
<InfiniteFadeCarousel
displayDuration={6000}
transitionDuration={1500}
autoPlay
pauseOnHover
showIndicators
showControls
>



<HeroBanner
  eyebrow="Serving Humanity with Humility"
  title="Empowering lives. Restoring dignity. Building stronger communities."
  subtitle="Together, we can create opportunities for a better tomorrow."
  description="AISVIP is a humanitarian and development organisation working to improve the lives of vulnerable and underserved populations, particularly communities affected by conflict, poverty and displacement across Northeast Nigeria."
  image="/images/hero1.PNG"
  mobileImage="/images/hero1.PNG"
  imageAlt="AISVIP humanitarian outreach supporting vulnerable communities in Northeast Nigeria"
  imageCredit="© AISVIP-Nigeria"
  position="left"
  verticalPosition="bottom"
  overlay="medium"
  height="min(780px, 88vh)"
  mobileHeight="min(700px, 85svh)"
  maxContentWidth="780px"
  priority
  buttons={[
    {
      label: "Discover AISVIP",
      href: "/about-us",
      variant: "primary",
    },
    {
      label: "Support Our Mission",
      href: "/donate",
      variant: "outline",
    },
  ]}
/>



<HeroBanner
  eyebrow="Protecting our planet"
  title="A future where people and nature thrive together."
  subtitle="Together, we can protect the natural world."
  description="We work with communities and partners to conserve biodiversity, restore ecosystems and build a sustainable future for generations to come."
  image="/images/hero1.PNG"
  mobileImage="/images/hero1.PNG"
  imageAlt="African elephants moving through their natural habitat"
  imageCredit="© Conservation Photography"
  position="left"
  verticalPosition="bottom"
  overlay="medium"
  height="min(780px, 88vh)"
  mobileHeight="min(700px, 85svh)"
  maxContentWidth="780px"
  priority
  buttons={[
    {
      label: "Explore our work",
      href: "/our-work",
      variant: "primary",
    },
    {
      label: "Support our mission",
      href: "/donate",
      variant: "outline",
    },
]}
/>



<HeroBanner
  eyebrow="Protection & Human Rights"
  title="Every person deserves safety, dignity and the opportunity to thrive."
  subtitle="Building safer and more inclusive communities."
  description="We strengthen community-based protection systems, promote the rights of vulnerable people and support initiatives addressing gender-based violence, child protection and the needs of persons with disabilities."
  image="/images/img-4.png"
  mobileImage="/images/img-4.png"
  imageAlt="Community protection and humanitarian support for vulnerable women and children"
  imageCredit="© AISVIP-Nigeria"
  position="left"
  verticalPosition="bottom"
  overlay="medium"
  height="min(780px, 88vh)"
  mobileHeight="min(700px, 85svh)"
  maxContentWidth="780px"
  buttons={[
    {
      label: "Explore Our Programmes",
      href: "/what-we-do",
      variant: "primary",
    },
    {
      label: "Our Projects",
      href: "/our-work",
      variant: "outline",
    },
  ]}
/>



<HeroBanner
  eyebrow="Skills Development & Livelihoods"
  title="Building skills. Creating opportunities. Transforming lives."
  subtitle="Empowering people to become architects of their own future."
  description="Through vocational training, entrepreneurship development, business mentorship and livelihood support, we equip vulnerable individuals and displaced communities with practical skills and opportunities for sustainable economic independence."
  image="/images/img-6.png"
  mobileImage="/images/img-6.png"
  imageAlt="Participants receiving practical vocational skills training in Northeast Nigeria"
  imageCredit="© AISVIP-Nigeria"
  position="left"
  verticalPosition="bottom"
  overlay="medium"
  height="min(780px, 88vh)"
  mobileHeight="min(700px, 85svh)"
  maxContentWidth="780px"
  buttons={[
    {
      label: "Explore Our Work",
      href: "/our-work",
      variant: "primary",
    },
    {
      label: "Partner With Us",
      href: "/partnerships",
      variant: "outline",
    },
  ]}
/>


</InfiniteFadeCarousel>







<CoreMessage />
<section className="mx-auto max-w-7xl px-4 mb-18">
<ImageContentGrid  />
</section>
<ImpactSection />
<RealLifeStories />
<ProgrammesShowcase />
    </>
  );
}
