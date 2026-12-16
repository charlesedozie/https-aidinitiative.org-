
import type { HeroBannerData } from "@/types/hero";

export const homepageHero: HeroBannerData = {
  id: "homepage-hero",

  eyebrow: "EMEKA ANAEBONAM FOUNDATION",

  title: "Empowering People. Transforming Communities.",

  subtitle: "Building a healthier, more inclusive future.",

  description:
    "We create opportunities through education, healthcare, skills acquisition and sustainable community development.",

  image:
    "https://www.emekaanaebonamfoundation.org/cover.webp",

  mobileImage:
    "https://www.emekaanaebonamfoundation.org/cover.webp",

  imageAlt:
    "Emeka Anaebonam Foundation community development initiative",

  imageCredit: "Emeka Anaebonam Foundation",

  position: "left",
  verticalPosition: "center",

  objectPosition: "center 40%",

  height: "min(720px, 78vh)",
  mobileHeight: "min(620px, 75svh)",

  maxContentWidth: "760px",

  overlay: "medium",
  textColor: "light",

  buttons: [
    {
      label: "Explore Our Work",
      href: "/our-work",
      variant: "primary",
    },
    {
      label: "Support Our Mission",
      href: "/donate",
      variant: "outline",
    },
  ],

  priority: true,
  rounded: false,
  showImageCredit: true,
};
