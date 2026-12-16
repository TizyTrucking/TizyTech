import Headline from "@/components/ui/Headline";

export const metadata = { title: "Privacy Policy | Tizy Tech" };

// TODO: Have this page reviewed by a qualified lawyer before launch.
export default function Page() {
  return (
    <section className="section-pad">
      <div className="container-x max-w-3xl">
        <Headline as="h1" text="Privacy Policy" className="text-4xl md:text-5xl" />
        <div className="glass-card mt-8 rounded-3xl p-8 text-navy-950/80 leading-relaxed">
          <p>We collect only the information you choose to send us, such as the details you enter in the WhatsApp quote builder, which are transmitted through WhatsApp and are subject to WhatsApp's own terms. We use this information to respond to your enquiry and deliver the services you request. We do not sell your personal information. Contact us to request access to or deletion of your information.</p>
        </div>
      </div>
    </section>
  );
}
