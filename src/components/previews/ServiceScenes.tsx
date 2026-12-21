import { demoById } from "@/data/demos";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  Check,
  ChevronRight,
  ChevronsLeftRight,
  CircleCheck,
  House,
  LayoutDashboard,
  Menu,
  ShoppingBag,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import type { ServiceAssets } from "@/types/service";
type Props = { assets: ServiceAssets };
const interior = "/images/demos/1600210492486-724fe5c67fb0.jpg";
function Photo({ src, small = false }: { src: string; small?: boolean }) {
  return (
    <Image
      loading="eager"
      alt=""
      src={src}
      fill
      sizes={
        small
          ? "(max-width:900px) 24vw, 170px"
          : "(max-width:900px) 80vw, 560px"
      }
    />
  );
}
export function Portfolios() {
  return (
    <>
      {["aurum", "aria-valen", "senthaazhini"].map(
        (slug, i) =>
          demoById[slug] && (
            <div
              key={slug}
              className={"case case-" + i + (i === 2 ? " handset" : " paper")}
            >
              <Photo
                small={i === 2}
                src={
                  i === 2
                    ? demoById[slug].mobileImage
                    : demoById[slug].desktopImage
                }
              />
            </div>
          ),
      )}
    </>
  );
}
function InteriorPage() {
  return (
    <div className="interior-page paper">
      <div className="mini-nav">
        <strong>Linden.</strong>
        <span>Studio　　 Projects　　 Services</span>
        <small>Get in touch ↗</small>
      </div>
      <div className="room">
        <Photo src={interior} />
        <div>
          Space to
          <br />
          live well.<small>Discover our work　 ↗</small>
        </div>
      </div>
      <div className="mini-nav">
        <strong>Our practice</strong>
        <span>Interiors　 /　 Furniture　 /　 Styling</span>
      </div>
    </div>
  );
}
export function Studio() {
  const demo = demoById["dakshin-nest"];
  if (!demo) return <InteriorPage />;
  return (
    <>
      <div className="store paper">
        <Photo src={demo.desktopImage} />
      </div>
      <div className="case-2 handset">
        <Photo small src={demo.mobileImage} />
      </div>
    </>
  );
}
export function Shop({ assets }: Props) {
  const store = assets["priya-couture"];
  return (
    <>
      {store && (
        <div className="store paper">
          <Photo src={store.desktop} />
        </div>
      )}
      <div className="bag handset">
        <div className="mini-nav">
          My bag <ShoppingBag />
        </div>
        <div className="bag-photo">
          <Photo small src="/images/demos/1483985988355-763728e1935b.jpg" />
        </div>
        <strong>City edit</strong>
        <p>Scarlet coat</p>
        <p>Size M　 /　 Qty 1</p>
        <small>View collection ↗</small>
      </div>
    </>
  );
}
function Panel({
  support = false,
  children,
}: {
  support?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="console paper">
      <div className="rail">
        <strong>{support ? "Sitecare" : "Orbit"}</strong>
        <span>
          <LayoutDashboard /> Overview
        </span>
        <span>
          {support ? <Wrench /> : <Users />}
          {support ? "Updates" : "Customers"}
        </span>
        <span>
          <Bell /> Activity
        </span>
      </div>
      <div className="report">
        <div className="mini-nav">
          <strong>{support ? "Website health" : "Activity overview"}</strong>
          Sample data
        </div>
        {children}
      </div>
    </div>
  );
}
export function Dashboard() {
  return (
    <Panel>
      <div className="plot">
        New enquiries　 /　 This week
        <svg viewBox="0 0 300 86" fill="none">
          <path stroke="#d5dfea" d="M0 20H300M0 45H300M0 70H300" />
          <path
            fill="#d4f3ee"
            d="M0 73L40 46 84 58 130 24 175 44 214 11 252 24 300 6V86H0Z"
          />
          <path
            stroke="#16766f"
            strokeWidth="3"
            d="M0 73L40 46 84 58 130 24 175 44 214 11 252 24 300 6"
          />
        </svg>
        Mon　　　 Wed　　　 Fri　　　 Sun
      </div>
      <strong>Customers</strong>
      {["Tara R.", "Milan K.", "Asha D."].map((n, i) => (
        <div className="record" key={n}>
          {n}
          <span>{["Design", "Support", "Consulting"][i]}</span>
          <small>{["Active", "Review", "Active"][i]}</small>
        </div>
      ))}
    </Panel>
  );
}
export function Support() {
  return (
    <Panel support>
      <div className="health">
        <CircleCheck />
        Site online <span>Backup complete</span>
      </div>
      <strong>Maintenance checklist</strong>
      {[
        "Update gallery images",
        "Check navigation links",
        "Review page speed",
      ].map((n, i) => (
        <div className="record" key={n}>
          {n}
          <small>{i === 2 ? "Scheduled" : "Complete"}</small>
        </div>
      ))}
      <div className="history">
        <strong>Update history</strong>
        <p>Today　　 Gallery refreshed</p>
        <p>Yesterday　　 Navigation fixed</p>
      </div>
    </Panel>
  );
}
export function Booking() {
  return (
    <div className="booking">
      {[0, 1, 2].map((i) => (
        <div key={i} className="handset">
          <div className="mini-nav">
            nest.
            <Menu />
          </div>
          {i === 0 ? (
            <>
              <House />
              <strong>
                Home care,
                <br />
                made easy.
              </strong>
              <p>What do you need?</p>
              <span>
                Cleaning <Sparkles />
              </span>
              <span>
                Repairs <Wrench />
              </span>
            </>
          ) : i === 1 ? (
            <>
              <strong>Book a clean</strong>
              <p>Choose a service</p>
              <span>
                Full home <Check />
              </span>
              <span>
                Kitchen <ChevronRight />
              </span>
              <span>
                Bathroom <ChevronRight />
              </span>
              <small>Continue →</small>
            </>
          ) : (
            <>
              <CircleCheck />
              <strong>You’re booked!</strong>
              <p>Full home cleaning</p>
              <span>Fri 18　·　10 am</span>
              <small>View booking</small>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
function Campaign() {
  return (
    <>
      <div className="mini-nav">
        LUMA® <Menu />
      </div>
      <strong>
        Light, shaped
        <br />
        by hand.
      </strong>
      <svg className="lamp" viewBox="0 0 180 200">
        <ellipse
          cx="90"
          cy="183"
          rx="86"
          ry="10"
          fill="#842616"
          opacity=".25"
        />
        <path fill="#b63516" d="M74 72H106L124 181Q90 188 56 181Z" />
        <path fill="#e34b20" d="M3 90A87 85 0 0 1 177 90Z" />
        <ellipse cx="90" cy="90" rx="87" ry="8" fill="#ffcd8b" />
        <ellipse cx="90" cy="90" rx="30" ry="6" fill="#fffae2" />
      </svg>
      <p>Studio lamp · First edition</p>
      <span>Email address</span>
      <small>
        Request details <ArrowUpRight />
      </small>
    </>
  );
}
export function Landing() {
  return (
    <>
      <div className="campaign paper">
        <Campaign />
      </div>
      <div className="campaign handset">
        <Campaign />
      </div>
    </>
  );
}
export function Comparison() {
  const [value, setValue] = useState(46);
  return (
    <div
      className="compare"
      style={{ "--split": value + "%" } as React.CSSProperties}
    >
      <div aria-hidden="true">
        <InteriorPage />
        <div className="legacy">
          <strong>Linden Interiors</strong>
          <p>Home　 |　 About us　 |　 Services　 |　 Contact</p>
          <div>
            <Photo src={interior} />
          </div>
          <h4>Welcome to our studio</h4>
          <p>Interior design, furniture and styling</p>
        </div>
        <span className="divider">
          <ChevronsLeftRight />
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        aria-label="Compare original and redesigned website"
        aria-valuetext={value + "% original, " + (100 - value) + "% redesign"}
        onChange={(e) => setValue(e.target.valueAsNumber)}
      />
      <div className="compare-labels">
        <span>Before</span>
        <span>After</span>
      </div>
    </div>
  );
}
