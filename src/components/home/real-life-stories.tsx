
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const stories = [
  {
    category: "LIVELIHOODS",
    title: "How access to opportunities can change lives",
    description:
      "Discover how skills development and livelihood opportunities can help vulnerable individuals build a more secure future.",
    image: "/images/story-1.png",
    href: "/stories",
  },
  {
    category: "COMMUNITY SUPPORT",
    title: "Building stronger communities together",
    description:
      "Learn how community-centred support can help families overcome challenges and move forward with hope.",
    image: "/images/story-2.png",
    href: "/stories",
  },
];

export function RealLifeStories() {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl lg:text-[54px]">
            Real-life stories
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-gray-600 sm:text-base">
            Every story represents a life, a journey and a new possibility.
            Discover the people and communities behind our work.
          </p>
        </div>

        {/* Stories grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">

          {/* Featured story */}
          <Link
            href={stories[0].href}
            className="group relative grid min-h-[350px] overflow-hidden rounded-2xl bg-[#F9BE50] md:col-span-8 md:grid-cols-2 lg:min-h-[390px]"
          >
            {/* Yellow text panel */}
            <div className="relative flex flex-col justify-center overflow-hidden px-7 py-10 sm:px-10 lg:px-12">
              {/* Decorative circle */}
              <div className="absolute -left-16 -top-20 h-48 w-48 rounded-full bg-[#F3A928]/50" />

              <div className="relative z-10">
                <span className="mb-5 block text-[10px] font-bold tracking-[0.18em] text-[#68430B]">
                  {stories[0].category}
                </span>

                <h3 className="max-w-sm text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                  {stories[0].title}
                </h3>

                <p className="mt-5 max-w-sm text-sm leading-6 text-[#493A20]">
                  {stories[0].description}
                </p>

                <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#171717] transition-all group-hover:gap-4">
                  Read the story
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </div>

            {/* Featured image */}
            <div className="relative min-h-[300px] overflow-hidden">
              <Image
                src={stories[0].image}
                alt="Community livelihood support"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Second story */}
          <Link
            href={stories[1].href}
            className="group flex flex-col overflow-hidden rounded-2xl bg-[#F0F2F4] md:col-span-4"
          >
            {/* Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={stories[1].image}
                alt="Community support and development"
                fill
                sizes="(max-width: 768px) 100vw, 30vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Story content */}
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center sm:px-8">
              <span className="mb-4 text-[10px] font-bold tracking-[0.18em] text-[#548B45]">
                {stories[1].category}
              </span>

              <h3 className="max-w-sm text-xl font-extrabold leading-snug text-[#171717] sm:text-2xl">
                {stories[1].title}
              </h3>

              <p className="mt-4 text-sm leading-6 text-gray-600">
                {stories[1].description}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#073D2B] transition-all group-hover:gap-4">
                Read the story
                <ArrowUpRight size={17} />
              </span>
            </div>
          </Link>
        </div>

        {/* More stories link */}
        <div className="mt-10 text-center">
          <Link
            href="/stories"
            className="inline-flex items-center gap-3 rounded-full border border-[#073D2B] px-7 py-3.5 text-sm font-bold text-[#073D2B] transition-all hover:bg-[#073D2B] hover:text-white"
          >
            Discover more stories
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
