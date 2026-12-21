import { DecodedFrame, PreviewLink } from "../ui/DecodedFrame";
import Image from "next/image";
import { site } from "@/config/site";
import { demoById } from "@/data/demos";
import Float from "../animations/Float";
import { Menu, ShoppingBag, ArrowRight } from "lucide-react";
import "./concepts.css";
const previews = {
  fashion: [
    "Model portfolio",
    "1524504388940-b1c1722653e1",
    "40vw",
    "21vw",
    340,
  ],
  boutique: ["Boutique", "1483985988355-763728e1935b", "31vw", "16vw", 255],
  interior: [
    "Interior studio",
    "1600210492486-724fe5c67fb0",
    "56vw",
    "30vw",
    472,
  ],
  phone: [
    "Mobile portfolio",
    "1534528741775-53994a69daeb",
    "19vw",
    "10vw",
    158,
  ],
} as const;

type Preview = keyof typeof previews;

const heroIds = {
  fashion: "aria-valen",
  boutique: "aurum",
  interior: "dakshin-nest",
  phone: "senthaazhini",
};
function Screen({
  name,
  children,
}: {
  name: Preview;
  children: React.ReactNode;
}) {
  const demo = site.useLiveHero ? demoById[heroIds[name]] : undefined;
  const url = demo?.url ?? site.demos[name].trim();
  const linked = /^https?:\/\//i.test(url) && URL.canParse(url);
  return (
    <DecodedFrame
      className={`screen ${name}`}
      fallback={
        linked ? (
          <PreviewLink url={url} name={demo?.name ?? previews[name][0]} demo />
        ) : (
          <a href="#work">Our work</a>
        )
      }
    >
      <div className="artwork" aria-hidden="true">
        {demo ? (
          <Image
            className="real-shot"
            src={name === "phone" ? demo.mobileImage : demo.desktopImage}
            alt={demo.name + " " + demo.category + " homepage"}
            fill
            loading="eager"
            fetchPriority={name === "fashion" ? "high" : "auto"}
            sizes={
              name === "phone"
                ? "(max-width:900px) 19vw, 160px"
                : `(max-width:900px) ${name === "boutique" ? "47vw" : "60vw"}, (max-width:1620px) ${name === "boutique" ? 25 : 32}vw, ${name === "boutique" ? 410 : 510}px`
            }
          />
        ) : (
          children
        )}
      </div>
      {linked && (
        <a
          className="demo"
          href={url}
          data-demo-view={demo?.name}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View Live Demo — ${demo?.name ?? previews[name][0]}`}
        >
          <span>View Live Demo</span>
        </a>
      )}
    </DecodedFrame>
  );
}

function Photo({ name }: { name: Preview }) {
  const [, id, mobile, desktop, max] = previews[name];
  return (
    <Image
      src={"/images/demos/" + id + ".jpg"}
      alt=""
      fill
      sizes={`(max-width: 760px) ${mobile}, (max-width: 900px) and (orientation: portrait) ${mobile}, (max-width: 1618px) ${desktop}, ${max}px`}
      loading="eager"
    />
  );
}
export default function Concepts() {
  return (
    <figure
      aria-label={
        site.useLiveHero
          ? "Live modelling, photography, real estate and founder demos"
          : "Studio website concepts"
      }
    >
      <Float>
        <div className="composition">
          <svg
            aria-hidden="true"
            className="network"
            viewBox="0 0 700 600"
            fill="none"
            stroke="currentColor"
          >
            <path d="M-80 395L28 458 130 400V130L345 6 621 160 780 70M178 690L314 564 530 564 693 470V290L770 240M-50 157L67 90 180 150M492 -30L587 26V150" />
            {[
              [28, 458],
              [345, 6],
              [621, 160],
              [693, 470],
              [530, 564],
              [67, 90],
              [587, 26],
            ].map(([x, y], i) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="4"
                fill={i % 3 ? "var(--aqua)" : "var(--gold)"}
              />
            ))}
          </svg>
          <Screen name="fashion">
            <Photo name="fashion" />
            <div className="bar">
              <strong>ER.</strong>
              <small>HOME　　 PORTFOLIO　　 ABOUT　　 CONTACT</small>
              <Menu />
            </div>
            <div className="title">
              Elena
              <br />
              Rossi<small>MODEL　 /　 MILAN</small>
              <span>View portfolio　 ⟶</span>
            </div>
          </Screen>
          <Screen name="boutique">
            <div className="bar">
              <Menu />
              <strong>MAISON</strong>
              <ShoppingBag />
            </div>
            <div className="collection">
              <Photo name="boutique" />
              <div className="title">
                <small>NEW ARRIVALS</small>The Fall
                <br />
                <i>Collection</i>
                <span>SHOP NOW</span>
              </div>
            </div>
          </Screen>
          <Screen name="interior">
            <Photo name="interior" />
            <div className="bar">
              <strong>Forma®</strong>
              <small>Studio　　 Projects　　 Contact</small>
              <Menu />
            </div>
            <div className="title">
              Spaces with
              <br />
              purpose.<span>Explore projects　 ↗</span>
            </div>
          </Screen>
          <Screen name="phone">
            <Photo name="phone" />
            <div className="bar">
              A.V.
              <Menu />
            </div>
            <div className="title">
              Aria
              <br />
              Vale<small>VISUAL ARTIST</small>
              <ArrowRight />
            </div>
          </Screen>
        </div>
      </Float>
    </figure>
  );
}
