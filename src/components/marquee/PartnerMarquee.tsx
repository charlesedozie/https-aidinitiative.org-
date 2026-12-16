
import Image from "next/image";
import styles from "./PartnerMarquee.module.css";

interface Partner {
  name: string;
  logo: string;
  website: string;
}

interface PartnerMarqueeProps {
  partners?: Partner[];
  duration?: number;
  reverse?: boolean;
}

const defaultPartners: Partner[] = [
  {
    name: "Partner One",
    logo: "/images/partners/partner-1.png",
    website: "https://example.com",
  },
  {
    name: "Partner Two",
    logo: "/images/partners/partner-2.png",
    website: "https://example.org",
  },
  {
    name: "Partner Three",
    logo: "/images/partners/partner-3.png",
    website: "https://example.net",
  },
  {
    name: "Partner Four",
    logo: "/images/partners/partner-4.png",
    website: "https://example.com",
  },
  {
    name: "Partner Five",
    logo: "/images/partners/partner-5.png",
    website: "https://example.org",
  },
];

export default function PartnerMarquee({
  partners = defaultPartners,
  duration = 30,
  reverse = false,
}: PartnerMarqueeProps) {
  if (!partners.length) return null;

  return (
    <section
      className={styles.partnerSection}
      aria-label="Our partners"
    >
      <div className={styles.marqueeViewport}>
        <div
          className={`${styles.marqueeTrack} ${
            reverse ? styles.reverse : ""
          }`}
          style={{ "--duration": `${duration}s` } as React.CSSProperties}
        >
          {[0, 1].map((copy) => (
            <div
              className={styles.partnerGroup}
              key={copy}
              aria-hidden={copy === 1}
            >
              {partners.map((partner, index) => (
                <a
                  key={`${partner.name}-${index}`}
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.partnerItem}
                  aria-label={`Visit ${partner.name} website`}
                  tabIndex={copy === 1 ? -1 : 0}
                >
                  <Image
                    src={partner.logo}
                    alt={copy === 0 ? partner.name : ""}
                    width={180}
                    height={90}
                    className={styles.partnerLogo}
                  />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
