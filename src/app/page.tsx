import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import AboutPreview from "@/components/sections/AboutPreview";
import ServicesOverview from "@/components/sections/ServicesOverview";
import ProductsHighlight from "@/components/sections/ProductsHighlight";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ClientsSlider from "@/components/sections/ClientsSlider";
import ContactCTA from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Aaffinity Sports Infra — India's most trusted ISO 9001:2015 certified sports infrastructure company serving Bihar, Jharkhand, and pan-India.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesOverview />
      <ProductsHighlight />
      <WhyChooseUs />
      <ClientsSlider />
      <ContactCTA />
    </>
  );
}
