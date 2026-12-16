
export type FooterLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  name: string;
  href: string;
  icon: "facebook" | "instagram" | "linkedin" | "youtube" | "twitter";
};

export const footerData = {
  brand: {
    name: "AISVIP-Nigeria",
    tagline: "Serving Humanity with Humility",
    description:
      "Aid Initiative to Support Vulnerable and Idle People (AISVIP) is a humanitarian and development organisation committed to supporting vulnerable and marginalised communities.",
    address: "Maiduguri, Borno State, Nigeria",
    email: "info@aidinitiative.org",
    phone: "+234 XXX XXX XXXX",
    logo: "/logo.webp",
  },

  aboutLinks: [
    { label: "Who We Are", href: "/about" },
    { label: "Our History", href: "/about/history" },
    { label: "Our Mission & Vision", href: "/about/mission-vision-values" },
    { label: "Leadership & Governance", href: "/about/leadership" },
    { label: "Our Partners", href: "/partners" },
    { label: "Contact Us", href: "/contact" },
  ],

  exploreLinks: [
    { label: "Our Programmes", href: "/programmes" },
    { label: "Our Projects", href: "/projects" },
    { label: "Our Impact", href: "/impact" },
    { label: "Beneficiary Stories", href: "/stories" },
    { label: "Latest News", href: "/news" },
    { label: "Publications & Resources", href: "/publications" },
    { label: "Careers & Vacancies", href: "/careers" },
    { label: "Procurement & Tenders", href: "/procurement" },
    { label: "Volunteer With Us", href: "/volunteer" },
  ],

  socialLinks: [
    { name: "Facebook", href: "https://facebook.com/", icon: "facebook" },
    { name: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { name: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
    { name: "YouTube", href: "https://youtube.com/", icon: "youtube" },
    { name: "X", href: "https://x.com/", icon: "twitter" },
  ] as SocialLink[],

  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Safeguarding Policy", href: "/safeguarding" },
    { label: "PSEA Policy", href: "/psea" },
    { label: "Whistleblowing", href: "/whistleblowing" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "Sitemap", href: "/sitemap" },
  ],

  copyright: {
    text: "Aid Initiative to Support Vulnerable and Idle People",
    year: new Date().getFullYear(),
  },

  admin: {
    label: "Staff Login",
    href: "/admin/login",
  },
};
