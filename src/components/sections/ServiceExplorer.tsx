import { featuredProjects } from "@/data/projects";
import { activeServices } from "@/data/serviceCatalog";
import ServiceAccordion from "../ui/ServiceAccordion";
import "./explorer.css";
export default function ServiceExplorer() {
  if (!activeServices.length) return null;
  const assets = Object.fromEntries(
    featuredProjects
      .filter((p) => p.publicationApproved)
      .map((p) => [
        p.slug,
        {
          desktop: p.desktopImage,
          mobile: p.mobileImage,
          websiteUrl: p.websiteUrl,
        },
      ]),
  );
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="service-heading">
          <div>
            <p className="eyebrow">02 / OUR SERVICES</p>
            <h2 id="services-title">
              What can we
              <br />
              <span>build for you</span>
              <b>?</b>
            </h2>
          </div>
          <p>
            From your first online presence to custom software for your
            business, we build solutions around your goals.
          </p>
        </div>
        <ServiceAccordion assets={assets} />
      </div>
    </section>
  );
}
