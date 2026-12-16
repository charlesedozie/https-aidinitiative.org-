
"use client";

import {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type CSSProperties,
} from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

export type InfiniteFadeCarouselProps = {
  children: ReactNode;

  // Timing (milliseconds)
  displayDuration?: number;
  transitionDuration?: number;
  initialDelay?: number;

  // Animation
  fadeIn?: boolean;
  fadeOut?: boolean;
  easing?: "linear" | "easeIn" | "easeOut" | "easeInOut";
  initialOpacity?: number;

  // Behaviour
  autoPlay?: boolean;
  pauseOnHover?: boolean;
  startIndex?: number;

  // Navigation
  showControls?: boolean;
  showIndicators?: boolean;

  // Layout
  height?: string | number;
  minHeight?: string | number;
  className?: string;
  style?: CSSProperties;

  // Accessibility
  ariaLabel?: string;
};

export default function InfiniteFadeCarousel({
  children,
  displayDuration = 5000,
  transitionDuration = 1200,
  initialDelay = 0,

  fadeIn = true,
  fadeOut = true,
  easing = "easeInOut",
  initialOpacity = 0,

  autoPlay = true,
  pauseOnHover = false,
  startIndex = 0,

  showControls = false,
  showIndicators = false,

  height,
  minHeight,
  className = "",
  style,

  ariaLabel = "Automatic content carousel",
}: InfiniteFadeCarouselProps) {
  const items = useMemo(
    () => Children.toArray(children),
    [children]
  );

  const total = items.length;

  const [activeIndex, setActiveIndex] = useState(() =>
    total > 0
      ? Math.min(Math.max(startIndex, 0), total - 1)
      : 0
  );

  const [isPaused, setIsPaused] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const duration = prefersReducedMotion
    ? 0
    : Math.max(0, transitionDuration / 1000);

  const next = useCallback(() => {
    setActiveIndex((current) =>
      total > 0 ? (current + 1) % total : 0
    );
  }, [total]);

  const previous = useCallback(() => {
    setActiveIndex((current) =>
      total > 0 ? (current - 1 + total) % total : 0
    );
  }, [total]);

  const goTo = useCallback(
    (index: number) => {
      if (index >= 0 && index < total) {
        setActiveIndex(index);
      }
    },
    [total]
  );

  // Keep index valid when children change.
  useEffect(() => {
    if (total === 0) {
      setActiveIndex(0);
      return;
    }

    setActiveIndex((current) => current % total);
  }, [total]);

  // Automatic infinite rotation.
  useEffect(() => {
    if (!autoPlay || isPaused || total <= 1) {
      return;
    }

    const timeout = window.setTimeout(
      next,
      Math.max(displayDuration, transitionDuration, 0) +
        (activeIndex === startIndex ? initialDelay : 0)
    );

    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    autoPlay,
    isPaused,
    total,
    next,
    displayDuration,
    transitionDuration,
    initialDelay,
    startIndex,
  ]);

  if (total === 0) return null;

  const currentItem = items[activeIndex];

  const initialAnimation = fadeIn
    ? { opacity: initialOpacity }
    : { opacity: 1 };

  const exitAnimation = fadeOut
    ? { opacity: 0 }
    : { opacity: 1 };

  const containerStyle: CSSProperties = {
    width: "100%",
    height,
    minHeight,
    display: "grid",
    position: "relative",
    overflow: "hidden",
    ...style,
  };

  return (
    <section
      className={className}
      style={containerStyle}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onMouseEnter={() => {
        if (pauseOnHover) setIsPaused(true);
      }}
      onMouseLeave={() => {
        if (pauseOnHover) setIsPaused(false);
      }}
      onFocus={() => {
        if (pauseOnHover) setIsPaused(true);
      }}
      onBlur={(event) => {
        if (
          pauseOnHover &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsPaused(false);
        }
      }}
    >
      {/* Animated content */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={activeIndex}
          initial={initialAnimation}
          animate={{ opacity: 1 }}
          exit={exitAnimation}
          transition={{
            duration,
            ease: easing,
          }}
          style={{
            gridArea: "1 / 1",
            width: "100%",
            minWidth: 0,
            alignSelf: "start",
          }}
        >
          {currentItem}
        </motion.div>
      </AnimatePresence>

      {/* Navigation controls */}
      {showControls && total > 1 && (
        <div
          style={{
            position: "absolute",
            zIndex: 10,
            bottom: 12,
            right: 12,
            display: "flex",
            gap: 8,
          }}
        >
          <button
            type="button"
            onClick={previous}
            aria-label="Previous slide"
          >
            &#8592;
          </button>

          {autoPlay && (
            <button
              type="button"
              onClick={() => setIsPaused((value) => !value)}
              aria-label={isPaused ? "Resume" : "Pause"}
            >
              {isPaused ? "Play" : "Pause"}
            </button>
          )}

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
          >
            &#8594;
          </button>
        </div>
      )}

      {/* Indicators */}
      {showIndicators && total > 1 && (
        <div
          style={{
            position: "absolute",
            zIndex: 10,
            bottom: 12,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 8,
          }}
        >
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={
                activeIndex === index ? "true" : undefined
              }
              style={{
                width: 9,
                height: 9,
                padding: 0,
                borderRadius: "50%",
                border: 0,
                cursor: "pointer",
                background:
                  activeIndex === index ? "#16a34a" : "#aaa",
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
