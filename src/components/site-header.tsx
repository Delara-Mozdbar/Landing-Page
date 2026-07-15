import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Help", href: "#help" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <Link href="#top" className="flex shrink-0 items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="LaslesVPN"
            width={140}
            height={35}
            priority
            className="h-7 w-auto sm:h-9"
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-foreground/80 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="#signin" className="hidden text-sm font-medium text-foreground/80 hover:text-primary sm:block">
            Sign In
          </Link>
          <Link
            href="#signup"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-8 rounded-full px-4 text-xs sm:h-9 sm:px-5 sm:text-sm",
              "border-primary text-primary hover:bg-secondary hover:text-primary"
            )}
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
