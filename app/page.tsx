import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Finishes } from "@/components/sections/Finishes";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { CTA } from "@/components/sections/CTA";
import { LocalBusinessSchema } from "@/components/Schema";

export default function Home() {
  return (
    <>
      <LocalBusinessSchema />
      <Hero />
      <TrustBar />
      <Finishes />
      <ServicesPreview />
      <Process />
      <Reviews limit={3} />
      <ServiceArea />
      <CTA />
    </>
  );
}
