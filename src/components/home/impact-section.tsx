
"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { impactData } from "@/data/impact-data";

type ImpactStatistic = {
  id: string;
  value: string;
  label: string;
  description: string;
  icon: React.ElementType;
};

type ImpactSectionProps = {
  data?: typeof impactData;
};

function AnimatedNumber({
  value,
}: {
  value: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const reduceMotion = useReducedMotion();

  const numericValue = Number(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9,.]/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      setCount(numericValue);
      return;
    }

    const duration = 2000;
    const startTime = performance.now();
    let animationFrame: number;

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * numericValue));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(numericValue);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, numericValue, reduceMotion]);

  return (
    <span ref={ref} aria-label={value}>
      {Math.floor(count).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function ImpactSection({
  data = impactData,
}: ImpactSectionProps) {
  return (
    <section
      className="overflow-hidden bg-[#17615B]"
      aria-label="Our impact"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 md:pb-14 md:pt-14 lg:px-10">

        <div className="mb-9">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {data.heading}
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-8">

          {data.statistics.map((item: ImpactStatistic, index: number) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="group flex items-start gap-3 sm:gap-4"
              >
                <div className="shrink-0 pt-1 text-white">
                  <Icon
                    size={34}
                    strokeWidth={2}
                    className="sm:h-10 sm:w-10"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <div className="text-3xl font-extrabold leading-none tracking-tight text-white sm:text-4xl lg:text-[42px]">
                    <AnimatedNumber value={item.value} />
                  </div>

                  <h3 className="mt-3 text-sm font-bold leading-snug text-white sm:text-base">
                    {item.label}
                  </h3>

                  <p className="mt-1 max-w-[220px] text-xs leading-5 text-white/70 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>

      <div className="relative h-24 w-full overflow-hidden sm:h-28 md:h-32">
        <Image
          src={data.backgroundImage}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#073D35]/20" />
      </div>
    </section>
  );
}
