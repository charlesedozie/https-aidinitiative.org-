
import Image from "next/image";

interface ImageContentCardProps {
  image: string;
  content: string;
  className?: string;
}

export default function ImageContentCard({
  image,
  content,
  className = "",
}: ImageContentCardProps) {
  return (
    <div
      className={`relative h-full bg-gradient-to-br from-[#f8edcf] via-[#fffdfb] to-[#b58b43] ${className}`}
    >
      {/* Inner card */}
      <div className="flex h-full flex-col rounded-[10px] bg-[#fffdfb] ">
        {/* Image */}
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg">
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

{/* Overlapping Content */}
<div className="relative z-10 -mt-16 mx-4 flex flex-1 flex-col rounded-lg border border-[#e7d8b5] bg-[#fffdfb] px-6 py-8 shadow-[0_5px_20px_rgba(0,0,0,0.08)] sm:px-8 sm:py-10">
  <div
    className="prose prose-lg max-w-none flex flex-1 flex-col text-gray-900
      prose-headings:font-bold
      prose-headings:text-black
      prose-p:leading-relaxed
      prose-a:text-blue-700
      prose-a:underline
      prose-button:rounded-full
      [&_a]:mt-auto [&_a]:self-start"
    dangerouslySetInnerHTML={{ __html: content }}
  />
</div>

      </div>
    </div>
  );
}
