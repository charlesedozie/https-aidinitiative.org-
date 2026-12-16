
import type { MegaMenuItem } from "./MegaMenu";

export const navigationItems: MegaMenuItem[] = [
  {
    label: "Our Work",
    href: "/our-work",
    sections: [
      {
        links: [
          { label: "Humanitarian Response", href: "/our-work/education" },
          { label: "Protection and GBV", href: "/our-work/health" },
          { label: "Food Security and Livelihoods", href: "/our-work/skills-acquisition" },
          { label: "WASH", href: "/our-work/community-development" },
          { label: "Agriculture and Climate Resilience", href: "/our-work/impact" },
        ],
      },
      {
        links: [
          { label: "Disability Inclusion", href: "/programmes" },
          { label: "Peacebuilding and Community Development", href: "/projects" },
          { label: "Education, TVET and Skills Development", href: "/our-work/youth-empowerment" },
          { label: "Projects & Locations", href: "/our-work/youth-empowerment" },
        ],
      },
    ],
    featured: {
      image: "/images/img 2.png",
      imageAlt: "Foundation community development programme",
      description:
        "We work with communities to expand opportunities in education, healthcare and skills development.",
      label: "Explore our work",
      href: "/our-work",
    },
  },
  {
    label: "About Us",
    href: "/about",
    sections: [
      {
        links: [
          { label: "Who we are", href: "/about" },
          { label: "Our history", href: "/about/history" },
          { label: "Our Profile", href: "/about/history" },
          { label: "Our vision and mission", href: "/about/vision-and-mission" },
          { label: "Our values", href: "/about/values" },
          { label: "Leadership", href: "/about/leadership" },
        ],
      },
      {
        links: [
          { label: "Our approach", href: "/about/our-approach" },
          { label: "Governance", href: "/partners" },
          { label: "Board of Directors", href: "/partners" },
          { label: "Leadership and Management", href: "/partners" },
          { label: "Partners and Donors", href: "/partners" },
          { label: "Transparency", href: "/transparency" },
          { label: "Contact us", href: "/contact" },
        ],
      },
    ],
    featured: {
      image: "/images/impact-banner.png",
      imageAlt: "Foundation team working with a community",
      description:
        "Learn about our mission, the people behind our work and the values that guide our commitment to communities.",
      label: "Discover our story",
      href: "/about",
    },
  },
  {
    label: "Get Involved",
    href: "/get-involved",
    sections: [
      {
        links: [
          { label: "Donate", href: "/donate" },
          { label: "Volunteer", href: "/volunteer" },
          { label: "Become a partner", href: "/partners/become-a-partner" },
          { label: "Corporate support", href: "/corporate-support" },
          { label: "Fundraise for us", href: "/fundraise" },
          { label: "Fundraise for us", href: "/fundraise" },
        ],
      },
      {
        links: [
          { label: "Support a programme", href: "/support-a-programme" },
          { label: "Make a difference", href: "/make-a-difference" },
          { label: "Community participation", href: "/community-participation" },
          { label: "Careers and Vacancies", href: "/faq" },
          { label: "Procurement Opportunities", href: "/faq" },
          { label: "Frequently asked questions", href: "/faq" },
        ],
      },
    ],
    featured: {
      image: "/images/Peacebuilding 1.png",
      imageAlt: "Volunteers supporting a community initiative",
      description:
        "Your support can help create opportunities and improve lives. Find a meaningful way to contribute.",
      label: "Get involved today",
      href: "/get-involved",
    },
  },
  {
    label: "News & Stories",
    href: "/news",
    sections: [
      {
        links: [
          { label: "Latest news", href: "/news" },
          { label: "Success & Community stories", href: "/stories" },
          { label: "Events", href: "/events" },
          { label: "Photo gallery", href: "/gallery" },
          { label: "Video Gallery", href: "/gallery" },
        ],
      },
      {
        links: [
          { label: "Videos", href: "/videos" },
          { label: "Publications", href: "/publications" },
          { label: "Announcements", href: "/media" },
          { label: "Reports and Resources", href: "/newsletter" },
          { label: "Newsletter", href: "/newsletter" },
        ],
      },
    ],
    featured: {
      image: "/images/Protection 1.png",
      imageAlt: "Community members participating in a foundation event",
      description:
        "Read the latest updates, discover community stories and see the progress of our programmes.",
      label: "Read our stories",
      href: "/news",
    },
  },
];
