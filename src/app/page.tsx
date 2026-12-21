import "@/components/ui/frames.css";
import FAQ from "@/components/sections/FAQ";
import ContactFooter from "@/components/layout/ContactFooter";
import "@/components/sections/closing.css";
import LiveDemos from "@/components/sections/LiveDemos";
import WhyClosely from "@/components/sections/WhyClosely";
import OurProcess from "@/components/sections/OurProcess";
import TechnologyStack from "@/components/sections/TechnologyStack";
import AboutClosely from "@/components/sections/AboutClosely";
import Testimonials from "@/components/sections/Testimonials";
import "@/components/sections/about.css";
import "@/components/sections/studio.css";
import Header from "@/components/layout/Header";
import Action from "@/components/ui/Action";
import Concepts from "@/components/sections/Concepts";
import Services from "@/components/sections/Services";
import FeaturedWork from "@/components/sections/FeaturedWork";
import ServiceExplorer from "@/components/sections/ServiceExplorer";
export default function Home() {
  return (
    <div id="home">
      <Header />
      <main>
        <div className="studio-intro">
          <section className="wrap hero">
            <div className="copy">
              <p className="eyebrow">
                Independent digital design &amp; development studio
              </p>
              <h1>
                <span>We bring your</span>
                <span>
                  vision <em>closer</em>
                </span>
                <span>
                  to the world<b>.</b>
                </span>
              </h1>
              <p className="description">
                From personal portfolios to powerful online stores, we craft
                websites that reflect your identity, connect with your audience
                and grow your business.
              </p>
              <div className="actions flex gap-4">
                <Action label="Explore Our Work" style="primary" />
                <Action label="Let's Talk" style="secondary" />
              </div>
            </div>
            <Concepts />
          </section>
          <Services />
        </div>
        <FeaturedWork />
        <ServiceExplorer />
        <LiveDemos />
        <WhyClosely />
        <OurProcess />
        <TechnologyStack />
        <AboutClosely />
        <Testimonials />
        <FAQ />
      </main>
      <ContactFooter />
    </div>
  );
}
