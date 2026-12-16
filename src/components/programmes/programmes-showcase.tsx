import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { programmes } from "@/data/programmes";

export default function ProgrammesShowcase() {
  return (
    <section
      aria-labelledby="programmes-heading"
      className="overflow-hidden bg-[#f7f8f3] py-20 md:py-20"
    >
      <div className="mx-auto mb-12 max-w-7xl px-5 md:px-8">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
    

          <Link
            href="/programmes"
            className="group inline-flex w-fit items-center gap-2 border-b border-[#83bd32] pb-2 text-sm font-bold text-[#173c2b] transition hover:text-[#83bd32]"
          >
            Explore all programmes
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      {/* Responsive grid – no horizontal scroll */}
      <div className="mx-auto max-w-[1800px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8">
          {programmes.map((program) => {
            const Icon = program.Icon;

            return (
              <article
                key={program.number}
                className="group relative flex flex-col overflow-hidden rounded-t-[28px] rounded-b-[10px] shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
                style={{ backgroundColor: program.color }}
              >
                {/* Image area */}
                <div className="relative h-[220px] overflow-hidden sm:h-[240px] md:h-[260px]">
                  <div
                    role="img"
                    aria-label={`${program.title} programme`}
                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url("${program.image}")`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                  <span className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white/20 bg-white text-lg font-bold text-[#173c2b] shadow-lg">
                    {program.number}
                  </span>
                </div>

                {/* Programme information */}
                <div
                  className="relative flex flex-1 flex-col px-5 pb-6 pt-12 text-center sm:px-6 sm:pb-7"
                  style={{ color: program.textColor }}
                >
                  {/* Floating icon */}
                  <div className="absolute left-1/2 top-0 flex h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[6px] border-white/90 bg-white shadow-md">
                    <Icon
                      size={34}
                      strokeWidth={1.6}
                      style={{ color: program.color }}
                    />
                  </div>

                  <h3 className="mx-auto min-h-[52px] max-w-[240px] text-lg font-bold leading-snug sm:text-xl">
                    {program.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 opacity-90">
                    {program.description}
                  </p>

                  <Link
                    href={program.href}
                    className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-current/40 px-5 py-3 text-sm font-bold transition duration-300 hover:border-white hover:bg-white hover:text-[#173c2b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    aria-label={`Explore ${program.title}`}
                  >
                    Explore programme
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}