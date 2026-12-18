import Image from "next/image";
import Float from "../animations/Float";
import { Menu, ShoppingBag, ArrowRight } from "lucide-react";
import "./concepts.css";
function Photo({ id }: { id: string }) {
  return (
    <Image
      src={"/images/demos/" + id + ".jpg"}
      alt=""
      fill
      sizes="(max-width: 700px) 55vw, 380px"
      loading="eager"
    />
  );
}
export default function Concepts() {
  return (
    <figure aria-label="Studio concepts for a model portfolio, a clothing store, an interior studio and a mobile portfolio">
      <Float>
        <div aria-hidden="true" className="composition">
          <svg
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
          <div className="screen fashion">
            <Photo id="1524504388940-b1c1722653e1" />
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
          </div>
          <div className="screen boutique">
            <div className="bar">
              <Menu />
              <strong>MAISON</strong>
              <ShoppingBag />
            </div>
            <div className="collection">
              <Photo id="1483985988355-763728e1935b" />
              <div className="title">
                <small>NEW ARRIVALS</small>The Fall
                <br />
                <i>Collection</i>
                <span>SHOP NOW</span>
              </div>
            </div>
          </div>
          <div className="screen interior">
            <Photo id="1600210492486-724fe5c67fb0" />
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
          </div>
          <div className="screen phone">
            <Photo id="1534528741775-53994a69daeb" />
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
          </div>
        </div>
      </Float>
    </figure>
  );
}
