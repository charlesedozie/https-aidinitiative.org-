
import Link from "next/link";
import { coreMessageData } from "@/data/home/core-message.data";

export function CoreMessage() {
  const data = coreMessageData;

  return (
    <section
      className="relative overflow-hidden text-center"
      aria-labelledby="core-message-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-5xl">

          {/* Main headline */}
          <h2
            id="core-message-heading"
            className={`mx-auto max-w-5xl text-center text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-6xl ${data.theme.headingColor}`}
          >
            {data.headline}
          </h2>

          {/* Supporting description */}
          <p
            className={`mx-auto mt-12 max-w-3xl text-center text-base leading-8 sm:text-lg sm:leading-9 ${data.theme.textColor}`}
          >
            {data.description}
          </p>

        </div>
      </div>
    </section>
  );
}
