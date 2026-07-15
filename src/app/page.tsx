import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { Features } from "@/components/features";
import { Pricing } from "@/components/pricing";
import { GlobalNetwork } from "@/components/global-network";
import { Testimonials } from "@/components/testimonials";
import { Subscribe } from "@/components/subscribe";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Features />
        <Pricing />
        <GlobalNetwork />
        <Testimonials />
        <Subscribe />
      </main>
      <SiteFooter />
    </div>
  );
}
