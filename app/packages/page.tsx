import type { Metadata } from "next";
import Headline from "@/components/ui/Headline";
import AbstractCurves from "@/components/ui/AbstractCurves";
import PackageExplorer from "@/components/packages/PackageExplorer";
import FaqAccordion from "@/components/packages/FaqAccordion";

export const metadata: Metadata = { title: "Service Packages | Tizy Tech" };

export default function PackagesPage() {
  return (
    <>
      <section className="section-pad relative isolate overflow-hidden !pb-10">
        <AbstractCurves variant="soft" />
        <div className="container-x relative max-w-4xl space-y-5">
          <Headline as="h1" text="Transparent, Value-Based **Service** Packages" className="text-4xl leading-[1.06] md:text-6xl" />
          <p className="max-w-2xl text-navy-950/75 md:text-lg">
            We organize our packages by individual service category so you only invest in what your business actually needs. Select any category below and book a quick WhatsApp call for a tailored quote.
          </p>
        </div>
      </section>
      <section className="px-5 pb-16 md:px-8"><div className="container-x"><PackageExplorer /></div></section>
      <section className="section-pad !pt-8">
        <div className="container-x max-w-3xl">
          <h2 className="mb-8 text-3xl md:text-4xl">Frequently asked questions</h2>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
