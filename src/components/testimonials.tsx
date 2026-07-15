"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Viezh Robert",
    location: "Warsaw, Poland",
    avatar: "/images/viezh-robert.png",
    rating: 4.5,
    quote: "Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best.",
  },
  {
    name: "Yessica Christy",
    location: "Shanxi, China",
    avatar: "/images/yessica-christy.png",
    rating: 4.5,
    quote: "I like it because I like to travel far and still connect with high speed.",
  },
  {
    name: "Kim Young Jou",
    location: "Seoul, South Korea",
    avatar: "/images/kim-young-jou.png",
    rating: 4.5,
    quote: "This is very unusual for my business that currently requires a virtual private network that has high security.",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);

  const goTo = (index: number) => {
    setActive((index + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
          Trusted by Thousands of Happy Customer
        </h2>
        <p className="mt-4 text-muted-foreground">
          These are the stories of our customers who have joined us with great pleasure when using this crazy
          feature.
        </p>
      </div>

      <div className="mt-10 grid items-stretch gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Card
            key={testimonial.name}
            className={cn(
              "flex flex-col gap-4 rounded-xl border px-5 py-6 shadow-none ring-0 transition-shadow sm:px-7 sm:py-7",
              active === index
                ? "border-primary shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
                : "border-border"
            )}
          >
            <div className="flex items-center gap-3">
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                width={50}
                height={50}
                className="size-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.location}</p>
              </div>
              <div className="ml-auto flex items-center gap-1 text-sm font-medium text-foreground">
                {testimonial.rating}
                <Star className="size-4 fill-[#f9a825] text-[#f9a825]" />
              </div>
            </div>
            <p className="text-sm leading-relaxed text-foreground/80">&ldquo;{testimonial.quote}&rdquo;</p>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-center gap-3 sm:justify-start">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              aria-label={`Show testimonial from ${testimonial.name}`}
              onClick={() => goTo(index)}
              className={cn(
                "transition-colors",
                active === index ? "h-3 w-10 rounded-full bg-primary" : "size-3 rounded-full bg-border"
              )}
            />
          ))}
        </div>

        <div className="flex justify-center gap-4 sm:justify-end">
          <button
            aria-label="Previous testimonial"
            onClick={() => goTo(active - 1)}
            className="flex size-12 items-center justify-center rounded-full border-2 border-primary bg-background text-primary transition-colors hover:bg-secondary sm:size-14"
          >
            <ChevronLeft className="size-5" strokeWidth={2.5} />
          </button>
          <button
            aria-label="Next testimonial"
            onClick={() => goTo(active + 1)}
            className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_20px_rgba(250,75,75,0.35)] transition-colors hover:bg-primary/90 sm:size-14"
          >
            <ChevronRight className="size-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
