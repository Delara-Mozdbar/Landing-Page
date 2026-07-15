import Image from "next/image";
import { Brands } from "@/components/brands";

export function GlobalNetwork() {
  return (
    <section className="bg-muted/60 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
          Huge Global Network of Fast VPN
        </h2>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          See LaslesVPN everywhere to make it easier for you when you move locations.
        </p>
      </div>

      <div className="mx-auto mt-8 w-full max-w-4xl px-4 sm:mt-10 sm:px-6">
        <Image
          src="/images/huge-global.png"
          alt="Map of LaslesVPN server locations worldwide"
          width={1080}
          height={540}
          className="h-auto w-full"
        />
      </div>

      <div className="mt-10 sm:mt-14">
        <Brands />
      </div>
    </section>
  );
}
