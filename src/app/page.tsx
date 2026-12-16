import { ChatDemo } from "@/components/ChatDemo";
import { CommandMarquee } from "@/components/CommandMarquee";
import { Faq, FAQ } from "@/components/Faq";
import { Features } from "@/components/Features";
import { FinalCta } from "@/components/FinalCta";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { SectionHeading } from "@/components/SectionHeading";
import { Stats } from "@/components/Stats";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: SITE.name,
      applicationCategory: "CommunicationApplication",
      operatingSystem: "WhatsApp",
      description: SITE.description,
      url: SITE.url,
      softwareVersion: SITE.version,
      offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <CommandMarquee />
      <Stats />
      <Features />
      <section id="demo" className="mx-auto max-w-6xl scroll-mt-28 px-6 pt-32">
        <SectionHeading eyebrow="Demo" title={<>Lihat cara <span className="text-aurora">bot membalas.</span></>}>
          Pilih contoh di bawah dan lihat simulasinya.
        </SectionHeading>
        <div className="mt-14">
          <ChatDemo />
        </div>
      </section>
      <HowItWorks />
      <Faq />
      <FinalCta />
    </>
  );
}
