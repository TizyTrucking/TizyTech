import Hero from "@/components/home/Hero";
import BentoGrid from "@/components/home/BentoGrid";
import Advantage from "@/components/home/Advantage";
import PackagesPreview from "@/components/home/PackagesPreview";
import Footprint from "@/components/home/Footprint";
import ConversionBanner from "@/components/home/ConversionBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BentoGrid />
      <Advantage />
      <PackagesPreview />
      <Footprint />
      <ConversionBanner />
    </>
  );
}
