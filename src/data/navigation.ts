import type { NavigationItem } from "@/types/site";
import type { MegaMenuItem } from "../components/MegaMenu";

export const mainNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about" },
      { label: "Our Mission & Vision", href: "/about#mission" }
    ]
  },
  {
    label: "Our Work",
    href: "/programmes",
    children: [
      { label: "Programmes", href: "/programmes" },
      { label: "Projects", href: "/projects" }
    ]
  },
  { label: "Our Impact", href: "/impact" },
  { label: "Stories & News", href: "/stories" },
  { label: "Contact", href: "/contact" },
  { label: "Donate", href: "/donate", emphasis: "primary" }
];








export const navigationItems: MegaMenuItem[] = [
  {
    label: "Our Work",
    href: "/our-work",
    sections: [
      {
        links: [
          { label: "Education", href: "/our-work/education" },
          { label: "Health", href: "/our-work/health" },
          { label: "Skills acquisition", href: "/our-work/skills-acquisition" },
          { label: "Community development", href: "/our-work/community-development" },
          { label: "Youth empowerment", href: "/our-work/youth-empowerment" },
          { label: "Our impact", href: "/our-work/impact" },
        ],
      },
      {
        links: [
          { label: "Our programmes", href: "/programmes" },
          { label: "Projects", href: "/projects" },
          { label: "Where we work", href: "/where-we-work" },
          { label: "Success stories", href: "/stories" },
          { label: "Research and reports", href: "/reports" },
        ],
      },
    ],
    featured: {
      image: "/images/mega-menu/our-work.jpg",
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
          { label: "Careers", href: "/careers" },
          { label: "Contact us", href: "/contact" },
        ],
      },
    ],
    featured: {
      image: "/images/mega-menu/about.jpg",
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
        ],
      },
      {
        links: [
          { label: "Support a programme", href: "/support-a-programme" },
          { label: "Make a difference", href: "/make-a-difference" },
          { label: "Community participation", href: "/community-participation" },
          { label: "Frequently asked questions", href: "/faq" },
        ],
      },
    ],
    featured: {
      image: "/images/mega-menu/get-involved.jpg",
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
          { label: "Community stories", href: "/stories" },
          { label: "Events", href: "/events" },
          { label: "Photo gallery", href: "/gallery" },
        ],
      },
      {
        links: [
          { label: "Videos", href: "/videos" },
          { label: "Publications", href: "/publications" },
          { label: "Media enquiries", href: "/media" },
          { label: "Newsletter", href: "/newsletter" },
        ],
      },
    ],
    featured: {
      image: "/images/mega-menu/news.jpg",
      imageAlt: "Community members participating in a foundation event",
      description:
        "Read the latest updates, discover community stories and see the progress of our programmes.",
      label: "Read our stories",
      href: "/news",
    },
  },
];
