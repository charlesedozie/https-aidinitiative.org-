
export type HeroPosition = "left" | "right" | "center";
export type HeroVerticalPosition = "top" | "center" | "bottom";
export type HeroOverlay = "none" | "light" | "medium" | "dark" | "strong";

export interface HeroButton {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "outline";
  external?: boolean;
}

export interface HeroBannerData {
  id?: string;

  // Content
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  buttons?: HeroButton[];

  // Images
  image: string;
  mobileImage?: string;
  imageAlt: string;
  imageCredit?: string;

  // Layout
  position?: HeroPosition;
  verticalPosition?: HeroVerticalPosition;
  objectPosition?: string;
  height?: string;
  mobileHeight?: string;
  maxContentWidth?: string;

  // Appearance
  overlay?: HeroOverlay;
  textColor?: "light" | "dark";
  rounded?: boolean;

  // Behaviour
  priority?: boolean;
  showImageCredit?: boolean;
}
