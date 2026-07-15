import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Subscribe() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-card px-6 py-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.05)] sm:flex-row sm:px-8 sm:py-10 sm:text-left">
        <div>
          <h2 className="text-xl font-bold text-foreground sm:text-2xl md:text-3xl">
            Subscribe Now for Get Special Features!
          </h2>
          <p className="mt-2 text-muted-foreground">Let&apos;s subscribe with us and find the fun.</p>
        </div>
        <Link
          href="#subscribe"
          className={cn(
            buttonVariants(),
            "h-12 w-full shrink-0 rounded-lg px-10 text-base shadow-[0_10px_20px_rgba(250,75,75,0.35)] sm:w-auto"
          )}
        >
          Subscribe Now
        </Link>
      </div>
    </section>
  );
}
