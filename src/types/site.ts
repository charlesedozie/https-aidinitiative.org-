export interface NavigationItem {
  label: string;
  href: string;
  description?: string;
  children?: NavigationItem[];
  emphasis?: "primary";
}

export interface SiteSettings {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  email: string;
  phone?: string;
  address?: string;
  socialLinks: {
    label: string;
    href: string;
  }[];
}
