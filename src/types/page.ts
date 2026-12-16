export interface InformationPageSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InformationPageData {
  slug: string;
  eyebrow: string;
  title: string;
  introduction: string;
  sections: InformationPageSection[];
  notice?: string;
}
