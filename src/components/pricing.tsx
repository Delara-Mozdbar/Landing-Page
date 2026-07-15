import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free Plan",
    price: "Free",
    period: "",
    highlighted: false,
    features: ["Unlimited Bandwidth", "Encrypted Connection", "No Traffic Logs", "Works on All Devices"],
  },
  {
    name: "Standard Plan",
    price: "$9",
    period: " / mo",
    highlighted: false,
    features: [
      "Unlimited Bandwidth",
      "Encrypted Connection",
      "Yes Traffic Logs",
      "Works on All Devices",
      "Connect Anywhere",
    ],
  },
  {
    name: "Premium Plan",
    price: "$12",
    period: " / mo",
    highlighted: true,
    features: [
      "Unlimited Bandwidth",
      "Encrypted Connection",
      "Yes Traffic Logs",
      "Works on All Devices",
      "Connect Anywhere",
      "Get New Features",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">Choose Your Plan</h2>
        <p className="mt-4 text-muted-foreground">
          Let&apos;s choose the package that is best for you and explore it happily and cheerfully.
        </p>
      </div>

      <div className="mx-auto mt-10 grid w-full max-w-5xl items-stretch gap-6 sm:mt-14 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "flex h-full flex-col items-center rounded-2xl border px-6 py-8 text-center shadow-none ring-0 sm:px-8 sm:py-10",
              plan.highlighted
                ? "border-primary shadow-[0_25px_50px_-12px_rgba(250,75,75,0.2)]"
                : "border-border"
            )}
          >
            <CardHeader className="flex w-full flex-col items-center px-0 text-center">
              <Image src="/images/box.png" alt="" width={90} height={102} className="mx-auto" />
              <h3 className="mt-5 text-lg font-semibold text-foreground">{plan.name}</h3>
            </CardHeader>
            <CardContent className="flex w-full flex-1 flex-col items-center px-0">
              <ul className="mx-auto mt-2 w-full max-w-[220px] flex-1 space-y-3 text-left">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm text-foreground/80">
                    <Image src="/images/checkmark.png" alt="" width={22} height={22} className="shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto w-full pt-10">
                <p className="text-2xl font-bold text-foreground">
                  {plan.price}
                  {plan.period && (
                    <span className="text-base font-normal text-muted-foreground">{plan.period}</span>
                  )}
                </p>

                <Link
                  href="#signup"
                  className={cn(
                    buttonVariants({ variant: plan.highlighted ? "default" : "outline" }),
                    "mt-6 h-11 w-full rounded-full text-sm font-medium",
                    !plan.highlighted && "border-primary text-primary hover:bg-secondary hover:text-primary"
                  )}
                >
                  Select
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
