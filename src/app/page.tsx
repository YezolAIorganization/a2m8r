import { SITE_URL } from "@/lib/site";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import ScrollStory from "@/components/ScrollStory";
import BlueprintConfigurator from "@/components/BlueprintConfigurator";
import Process from "@/components/Process";
import Work from "@/components/Work";
import WhyAndFaq from "@/components/WhyAndFaq";
import ContactAndFooter from "@/components/ContactAndFooter";
import CommandPaletteAndDock from "@/components/CommandPaletteAndDock";
import { ArchitecturalDivider } from "@/components/VisualPrimitives";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "a2m8r",
  url: SITE_URL,
  email: "teama2m8r.hello@gmail.com",
  telephone: "+92-371-5879074",
  description:
    "Automation and development agency building websites, apps, and tools, and automating repetitive business work.",
  areaServed: "Worldwide",
  serviceType: [
    "Workflow Automation",
    "AI Agents & Chatbots",
    "Web Development",
    "App Development",
  ],
  sameAs: [
    "https://www.youtube.com/channel/UCGb6a11EG-7NTcZr2Mu7Rhg",
    "https://www.tiktok.com/@a2m8r0",
    "https://www.linkedin.com/in/shahisl",
    "https://x.com/a2m8rX",
    "https://www.instagram.com/a2m8_r",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-medium focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <ScrollStory />
        <BlueprintConfigurator />
        <ArchitecturalDivider label="03 // EXECUTION" />
        <Process />
        <ArchitecturalDivider label="04 // DEPLOYMENTS" />
        <Work />
        <ArchitecturalDivider label="05 // STANDARDS" />
        <WhyAndFaq />
        <ArchitecturalDivider label="06 // INITIATE" />
        <ContactAndFooter />
      </main>
      <CommandPaletteAndDock />
    </>
  );
}