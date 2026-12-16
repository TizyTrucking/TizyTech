import Eyebrow from "@/components/ui/Eyebrow";
import Headline from "@/components/ui/Headline";
import PackageExplorer from "@/components/packages/PackageExplorer";

export default function PackagesPreview() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="max-w-3xl space-y-5">
          <Eyebrow>Value-Driven Packages</Eyebrow>
          <Headline text="Tailored Packages For Every **Service** Category" className="text-3xl md:text-5xl" />
          <p className="text-navy-950/70">
            Select a service category below to inspect its dedicated packages. Every engagement is scoped to your exact market and goals. Book a call for an instant custom quote.
          </p>
        </div>
        <div className="mt-12"><PackageExplorer /></div>
      </div>
    </section>
  );
}
