
import ImageContentCard from "./ImageContentCard";

interface ImageContentGridProps {
  className?: string;
}

const cards = [
  {
    image: "/images/Mental Health.png",
    content: `
      <span class="text-sm font-semibold uppercase tracking-wider text-amber-700">
        Livelihood & Economic Empowerment
      </span>
      <h2>Migrant Returnees Economic Assistance</h2>
      <p class="mb-6">
        Through its MPRR project in Damaturu, AISVIP supported migrant returnees
        with vocational training, entrepreneurship development, start-up grants
        and vocational toolkits to promote economic independence and sustainable
        reintegration.
      </p>
     <a
  href="#"
  rel="noopener noreferrer"
  class="inline-block rounded-full border-2 border-green-900 bg-transparent px-6 py-2 text-green-900 no-underline transition-colors hover:bg-green-900 hover:text-white"
>
  Read More
</a>
    `,
  },
  {
    image: "/images/Peacebuilding 1.png",
    content: `
      <span class="text-sm font-semibold uppercase tracking-wider text-amber-700">
        Skills Development
      </span>
      <h2>Vocational Skills Training for IDPs</h2>
      <p class="mb-6">
        AISVIP delivered practical skills training for displaced men and women
        in MMC and Jere LGAs, covering tailoring, carpentry, leatherwork,
        soap production, welding, entrepreneurship and financial literacy.
      </p>
     <a
  href="#"
  rel="noopener noreferrer"
  class="inline-block rounded-full border-2 border-green-900 bg-transparent px-6 py-2 text-green-900 no-underline transition-colors hover:bg-green-900 hover:text-white"
>
  Read More
</a>
    `,
  },
  {
    image: "/images/edu.png",
    content: `
      <span class="text-sm font-semibold uppercase tracking-wider text-amber-700">
        Climate Resilience
      </span>
      <h2>Briquette Production & Green Livelihoods</h2>
      <p class="mb-6">
        Working with vulnerable households across Borno and Yobe, AISVIP
        promoted eco-friendly briquette production from biodegradable waste,
        creating alternative income opportunities while supporting
        environmental sustainability.
      </p>
   <a
  href="#"
  rel="noopener noreferrer"
  class="inline-block rounded-full border-2 border-green-900 bg-transparent px-6 py-2 text-green-900 no-underline transition-colors hover:bg-green-900 hover:text-white"
>
  Read More
</a>
    `,
  },
  {
    image: "/images/img 1.png",
    content: `
      <span class="text-sm font-semibold uppercase tracking-wider text-amber-700">
        Protection & Human Rights
      </span>
      <h2>Strengthening Community-Based Protection</h2>
      <p class="mb-6">
        AISVIP strengthened local protection systems in Borno and Yobe,
        supporting safer communities through GBV and child protection
        capacity building, disability inclusion and improved referral
        mechanisms for vulnerable people.
      </p>
    <a
  href="#"
  rel="noopener noreferrer"
  class="inline-block rounded-full border-2 border-green-900 bg-transparent px-6 py-2 text-green-900 no-underline transition-colors hover:bg-green-900 hover:text-white"
>
  Read More
</a>
    `,
  },
];


export default function ImageContentGrid({
  className = "",
}: ImageContentGridProps) {
  return (
    <section
      className={`
        grid grid-cols-1
        sm:grid-cols-2
        md:grid-cols-4
        gap-8
        items-stretch
        w-full
        ${className}
      `}
    >
      {cards.map((card, index) => (
        <div key={index} className="min-w-0 h-full">
          <ImageContentCard
            image={card.image}
            content={card.content}
            className="h-full"
          />
        </div>
      ))}
    </section>
  );
}
