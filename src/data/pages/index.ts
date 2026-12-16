import type { InformationPageData } from "@/types/page";

/**
 * Starter copy for the interior pages. Replace with AISVIP-approved content.
 * Keep content here rather than embedding organisational copy in JSX.
 */
export const informationPages: Record<string, InformationPageData> = {
  about: {
    slug: "about",
    eyebrow: "Who we are",
    title: "About AISVIP",
    introduction:
      "Learn about the organisation, its purpose and the values that guide its work. This proof-of-concept page is ready for AISVIP's approved institutional profile.",
    sections: [
      {
        heading: "Our mission",
        paragraphs: [
          "Insert the organisation's approved mission statement here. The final copy should describe AISVIP's purpose, the people and communities it serves, and the approach it takes."
        ]
      },
      {
        heading: "Our vision and values",
        paragraphs: [
          "Use this section to explain AISVIP's long-term vision and the principles that guide its decisions, partnerships and programmes."
        ]
      },
      {
        heading: "Governance and accountability",
        paragraphs: [
          "Add verified information about governance, leadership, safeguarding, accountability and organisational registration. Do not publish unconfirmed names or registration details."
        ]
      }
    ],
    notice: "Illustrative page structure. Replace all placeholder copy with approved AISVIP information."
  },
  programmes: {
    slug: "programmes",
    eyebrow: "What we do",
    title: "Our programmes",
    introduction:
      "Explore the programme areas AISVIP chooses to present, with each programme linked to its objectives, activities, locations and verified results.",
    sections: [
      {
        heading: "Programme areas",
        paragraphs: [
          "Programme cards and detailed programme descriptions will be managed as structured content, allowing AISVIP administrators to update information without changing the frontend."
        ],
        bullets: [
          "Water, sanitation and hygiene",
          "Mental health and psychosocial support",
          "Peacebuilding and community development",
          "Food security and livelihoods",
          "Agriculture and resilience",
          "Protection and inclusion"
        ]
      },
      {
        heading: "How programmes are delivered",
        paragraphs: [
          "Add AISVIP-approved information about community participation, needs assessment, implementation partners, monitoring and evaluation."
        ]
      }
    ],
    notice: "Programme categories are a draft content structure and should be confirmed by AISVIP."
  },
  projects: {
    slug: "projects",
    eyebrow: "Where we work",
    title: "Projects",
    introduction:
      "A structured overview of projects, locations, objectives, implementation periods and progress, using verified project records.",
    sections: [
      {
        heading: "Project directory",
        paragraphs: [
          "Project listings will be populated from approved AISVIP records. Each project can have its own page with a summary, location, activities, status, photographs and reports."
        ]
      },
      {
        heading: "Project accountability",
        paragraphs: [
          "Add approved project reports, donor acknowledgements and monitoring information where publication is authorised. Clearly distinguish ongoing activities from completed projects."
        ]
      }
    ],
    notice: "No project names, dates, locations or achievements have been invented for this demonstration."
  },
  impact: {
    slug: "impact",
    eyebrow: "Evidence of change",
    title: "Our impact",
    introduction:
      "Present the outcomes of AISVIP's work through transparent indicators, project evidence and community stories.",
    sections: [
      {
        heading: "Impact indicators",
        paragraphs: [
          "Verified indicators will be displayed here with their reporting period, source and methodology. Every figure should be traceable to an approved report or monitoring record."
        ]
      },
      {
        heading: "Reports and evidence",
        paragraphs: [
          "Provide links to annual reports, project evaluations, research and other evidence that helps visitors understand the results and limitations of the organisation's work."
        ]
      }
    ],
    notice: "Impact figures are intentionally omitted until AISVIP supplies approved data and reporting periods."
  },
  stories: {
    slug: "stories",
    eyebrow: "News and perspectives",
    title: "Stories & news",
    introduction:
      "Share organisational updates, field reports, community perspectives and stories that explain the people and purpose behind the work.",
    sections: [
      {
        heading: "Latest updates",
        paragraphs: [
          "News and story cards will be connected to the content management system. Editors will be able to add titles, summaries, publication dates, featured images, authors and full article content."
        ]
      },
      {
        heading: "Responsible storytelling",
        paragraphs: [
          "All beneficiary stories and photographs should follow informed-consent, safeguarding, privacy and dignity standards. Sensitive personal details should never be published without appropriate authorisation."
        ]
      }
    ]
  },
  contact: {
    slug: "contact",
    eyebrow: "Get in touch",
    title: "Contact AISVIP",
    introduction:
      "Use this page to provide verified contact channels for programme enquiries, partnerships, media requests and general correspondence.",
    sections: [
      {
        heading: "Contact information",
        paragraphs: [
          "Add AISVIP's confirmed office address, telephone number, email address and official social media accounts here."
        ]
      },
      {
        heading: "Send an enquiry",
        paragraphs: [
          "A secure, accessible contact form can be connected after the organisation confirms its recipient mailbox, privacy notice and enquiry-handling process."
        ]
      }
    ],
    notice: "Contact details are placeholders and must be confirmed before publication."
  },
  donate: {
    slug: "donate",
    eyebrow: "Support the work",
    title: "Make a difference",
    introduction:
      "This page will explain how supporters can contribute to AISVIP's work and how donations are acknowledged and accounted for.",
    sections: [
      {
        heading: "Giving securely",
        paragraphs: [
          "The donation experience will be connected to an approved payment account after AISVIP confirms its legal entity, settlement account, currencies and donor receipt requirements."
        ]
      },
      {
        heading: "Transparency",
        paragraphs: [
          "Provide clear information about how contributions are used, any applicable processing fees, donor privacy and the organisation's reporting commitments."
        ]
      }
    ],
    notice: "Donation payments are not enabled in this proof of concept. No live transaction can be made from this page."
  }
};
