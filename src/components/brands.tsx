import Image from "next/image";

const brands = [
  { src: "/images/netflix.png", alt: "Netflix", width: 150, height: 48 },
  { src: "/images/reddit.png", alt: "Reddit", width: 150, height: 49 },
  { src: "/images/amazon.png", alt: "Amazon", width: 150, height: 50 },
  { src: "/images/discord.png", alt: "Discord", width: 150, height: 50 },
  { src: "/images/spotify.png", alt: "Spotify", width: 150, height: 45 },
];

export function Brands() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
      <div className="flex flex-nowrap items-center justify-between gap-3 opacity-70 grayscale sm:gap-6 md:gap-10">
        {brands.map((brand) => (
          <Image
            key={brand.alt}
            src={brand.src}
            alt={brand.alt}
            width={brand.width}
            height={brand.height}
            className="h-5 w-auto shrink-0 object-contain sm:h-7 md:h-9 lg:h-10"
          />
        ))}
      </div>
    </div>
  );
}
