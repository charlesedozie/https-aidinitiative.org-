
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import type {
  HeroBannerData,
  HeroPosition,
  HeroOverlay,
} from "@/types/hero";

interface HeroBannerProps extends HeroBannerData {
  className?: string;
}

const horizontalPosition: Record<HeroPosition, string> = {
  left: "mr-auto text-left items-start",
  center: "mx-auto text-center items-center",
  right: "ml-auto text-right items-end",
};

const overlayStyles: Record<HeroOverlay, string> = {
  none: "from-black/65 via-black/20",
  light: "from-black/60 via-black/15",
  medium: "from-black/70 via-black/25",
  dark: "from-black/75 via-black/35",
  strong: "from-black/85 via-black/45",
};

const buttonStyles = {
  primary:
    "bg-[#cb4328] border-[#cb4328] text-white hover:bg-[#a82d1c]",
  secondary:
    "bg-white border-white text-[#0d403b] hover:bg-gray-100",
  outline:
    "bg-transparent border-white text-white hover:bg-white hover:text-[#0d403b]",
};

export default function HeroBanner({
  eyebrow,
  title,
  subtitle,
  description,
  buttons = [],
  image,
  mobileImage,
  imageAlt,
  imageCredit,
  position = "left",
  objectPosition = "center",
  height = "min(760px, 85vh)",
  mobileHeight = "min(600px, 75svh)",
  maxContentWidth = "760px",
  overlay = "medium",
  textColor = "light",
  rounded = false,
  priority = false,
  showImageCredit = true,
  className = "",
}: HeroBannerProps) {
  const isLight = textColor === "light";

  return (
    <section
      aria-label={title}
      className={`
        relative isolate w-full overflow-hidden
        h-[var(--hero-mobile-height)]
        min-h-[440px]
        md:h-[var(--hero-height)]
        bg-[#102b25]
        ${rounded ? "rounded-xl" : ""}
        ${className}
      `}
      style={
        {
          "--hero-height": height,
          "--hero-mobile-height": mobileHeight,
        } as React.CSSProperties
      }
    >
      {/* Full background photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="100vw"
          quality={100}
          className="object-cover"
          style={{ objectPosition }}
        />

        {mobileImage && (
          <div className="absolute inset-0 md:hidden">
            <Image
              src={mobileImage}
              alt={imageAlt}
              fill
              priority={priority}
              sizes="100vw"
              quality={100}
              className="object-cover"
              style={{ objectPosition }}
            />
          </div>
        )}
      </div>

      {/* Gradient ONLY at the bottom */}
      <div
        aria-hidden="true"
        className={`
          absolute inset-x-0 bottom-0 z-10
          h-[65%] pointer-events-none
          bg-gradient-to-t
          ${overlayStyles[overlay]}
          to-transparent
        `}
      />

      {/* Bottom content area */}
      <div className="
        absolute inset-x-0 bottom-0 z-20
        w-full
        px-5 pb-12 pt-16
        sm:px-8 sm:pb-14
        md:px-12 md:pb-16
        lg:px-16
      ">
        <div className="
          mx-auto w-full max-w-[1440px]
        ">
          <div
            className={`
              flex w-full flex-col
              ${horizontalPosition[position]}
              ${isLight ? "text-white" : "text-white"}
            `}
            style={{ maxWidth: maxContentWidth }}
          >
            {/* Eyebrow */}
            {eyebrow && (
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[3px] w-8 bg-[#cb4328]" />
                <span className="
                  text-xs font-bold uppercase
                  tracking-[0.18em]
                  sm:text-sm
                ">
                  {eyebrow}
                </span>
              </div>
            )}

            {/* Heading */}
            <h1 className="
              max-w-3xl
              text-3xl font-extrabold
              leading-[1.08] tracking-tight
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
              [text-wrap:balance]
            ">
              {title}
            </h1>

            {/* Subtitle */}
            {subtitle && (
              <h2 className="
                mt-3 max-w-2xl
                text-lg font-semibold
                leading-snug
                sm:text-xl md:text-2xl
              ">
                {subtitle}
              </h2>
            )}

            {/* Description */}
            {description && (
              <p className="
                mt-3 max-w-xl
                text-sm leading-6
                text-white/90
                sm:text-base sm:leading-7
              ">
                {description}
              </p>
            )}

            {/* Buttons */}
            {buttons.length > 0 && (
              <div className={`
                mt-6 flex flex-wrap gap-3
                ${
                  position === "center"
                    ? "justify-center"
                    : position === "right"
                      ? "justify-end"
                      : "justify-start"
                }
              `}>
                {buttons.map((button, index) => {
                  const variant =
                    button.variant ||
                    (index === 0 ? "primary" : "outline");

                  return (
                    <Link
                      key={`${button.label}-${index}`}
                      href={button.href}
                      target={
                        button.external ? "_blank" : undefined
                      }
                      rel={
                        button.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={`
                        inline-flex min-h-11
                        items-center justify-center gap-2
                        rounded-full border-2
                        px-6 py-2.5
                        text-sm font-bold
                        transition-all duration-300
                        hover:-translate-y-0.5
                        focus-visible:outline-none
                        focus-visible:ring-4
                        focus-visible:ring-white/50
                        ${buttonStyles[variant]}
                      `}
                    >
                      {button.label}

                      {button.external ? (
                        <ExternalLink size={16} />
                      ) : (
                        <ArrowRight size={17} />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image credit */}
      {showImageCredit && imageCredit && (
        <div className="
          absolute right-4 top-4 z-20
          rounded bg-black/30
          px-2 py-1
          text-[10px] text-white/90
          backdrop-blur-sm
          sm:text-xs
        ">
          {imageCredit}
        </div>
      )}
    </section>
  );
}
