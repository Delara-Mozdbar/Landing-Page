import Image from "next/image";

const features = [
  "Powerful online protection.",
  "Internet without borders.",
  "Superchanged VPN.",
  "No specific time limits.",
];

export function Features() {
  return (
    <section id="features" className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-2">
      <div className="order-2 mx-auto w-full max-w-sm md:order-1">
        <Image
          src="/images/illustration-2.png"
          alt="Person celebrating LaslesVPN features"
          width={520}
          height={520}
          className="h-auto w-full"
        />
      </div>

      <div className="order-1 text-center md:order-2 md:text-left">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
          We Provide Many Features You Can Use
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground md:mx-0">
          You can explore the features that we provide with fun and have their own functions each feature.
        </p>
        <ul className="mx-auto mt-6 max-w-sm space-y-4 md:mx-0">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <Image src="/images/checkmark.png" alt="" width={22} height={22} />
              <span className="text-foreground/90">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
