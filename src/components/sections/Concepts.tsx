import Image from "next/image";
import { site } from "@/config/site";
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

function Screen({
  name,
  children,
}: {
  name: Preview;
  children: React.ReactNode;
}) {
  const url = site.demos[name].trim();
  const linked = /^https?:\/\//i.test(url) && URL.canParse(url);
  return (
    <div className={`screen ${name}`}>
      <div className="artwork" aria-hidden="true">
        {children}
      </div>
      {linked && (
        <a
          className="demo"
          href={url}
          aria-label={`View Demo — ${previews[name][0]}`}
        >
          <span>View Demo</span>
        </a>
      )}
    </div>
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
    <figure aria-label="Studio concepts for a model portfolio, a clothing store, an interior studio and a mobile portfolio">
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
