import Headline from "@/components/ui/Headline";

export const metadata = { title: "Terms of Service | Tizy Tech" };

// TODO: Have this page reviewed by a qualified lawyer before launch.
export default function Page() {
  return (
    <section className="section-pad">
      <div className="container-x max-w-3xl">
        <Headline as="h1" text="Terms of Service" className="text-4xl md:text-5xl" />
        <div className="glass-card mt-8 rounded-3xl p-8 text-navy-950/80 leading-relaxed">
          <p>Quotes are provided on request and are scoped to your market, platform, and requirements. Engagements begin once scope and terms are confirmed in writing over WhatsApp or email. Delivery timelines depend on third-party approvals (state agencies, marketplaces, banks) outside our control. Clients are responsible for lawful use of deliverables, including outreach rules that apply to lead data.</p>
        </div>
      </div>
    </section>
  );
}
