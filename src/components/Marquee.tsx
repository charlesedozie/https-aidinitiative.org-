
import type { CSSProperties } from "react";
import styles from "./Marquee.module.css";

interface MarqueeProps {
  items?: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
}

const defaultItems = [
  "Mobile Applications",
  "Websites",
  "Custom Software",
];

export default function Marquee({
  items = defaultItems,
  duration = 28,
  reverse = false,
  className = "",
}: MarqueeProps) {
  if (!items.length) return null;

  const animationStyle = {
    "--marquee-duration": `${duration}s`,
  } as CSSProperties;

  return (
    <section
      className={`${styles.marquee} ${className}`}
      aria-label={`Our services: ${items.join(", ")}`}
    >
      <div className={styles.viewport}>
        <div
          className={`${styles.track} ${
            reverse ? styles.reverse : ""
          }`}
          style={animationStyle}
        >
          {[0, 1].map((copy) => (
            <div
              className={styles.group}
              key={copy}
              aria-hidden={copy === 1}
            >
              {items.map((item, index) => (
                <span className={styles.item} key={`${item}-${index}`}>
                  <span className={styles.label}>{item}</span>
                  <span className={styles.separator} aria-hidden="true">
                    ✳
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
