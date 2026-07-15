import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="top" className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pt-12 pb-16 sm:gap-10 sm:px-6 sm:pt-16 sm:pb-20 md:grid-cols-2 md:pt-24">
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Want anything to be easy with <span className="text-primary">LaslesVPN</span>.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted-foreground md:mx-0">
          Provide a network for all your needs with ease and fun using LaslesVPN, discover interesting features from
          us.
        </p>
        <Link href="#pricing" className={cn(buttonVariants(), "mt-8 h-12 rounded-full px-8 text-base")}>
          Get Started
        </Link>
      </div>

      <div className="relative mx-auto w-full max-w-md">
        <Image
          src="/images/illustration-1.png"
          alt="Person using LaslesVPN on a laptop"
          width={600}
          height={380}
          priority
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
