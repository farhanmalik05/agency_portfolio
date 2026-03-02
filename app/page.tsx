import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ClientLogos from "@/components/home/ClientLogos";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedWork from "@/components/home/FeaturedWork";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import HomeCTA from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Alex Rivera — Shopify & UI/UX Designer",
  description:
    "Premium Shopify store design, UI/UX design, graphic design, and product video ads. Helping brands convert visitors into loyal customers.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <ServicesOverview />
      <FeaturedWork />
      <Stats />
      <Testimonials />
      <HomeCTA />
    </>
  );
}
