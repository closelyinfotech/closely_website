import { advantages } from "@/data/advantages";
type Props = { active: number; select: (index: number) => void };
export default function BrandNetwork({ active, select }: Props) {
  return (
    <div
      className="brand-network"
      role="group"
      aria-label="Explore the six advantages"
    >
      <svg viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <g stroke="currentColor">
          <circle cx="300" cy="300" r="261" strokeDasharray="2 8" />
          <circle cx="300" cy="300" r="191" />
          <circle cx="300" cy="300" r="143" strokeDasharray="4 10" />
          <path d="M150 78H450L538 300 450 522H150L62 300Z" />
        </g>
        {advantages.map(({ path, title }, i) => (
          <g key={title}>
            <path
              className="brand-branch"
              d={path}
              pathLength="1"
              data-selected={active === i}
            />
            {active === i && (
              <circle
                className="brand-signal"
                r="5"
                fill="var(--gold)"
                style={{ offsetPath: 'path("' + path + '")' }}
              />
            )}
          </g>
        ))}
        {/* Symbol geometry from public/images/brand/temporary.svg, scaled without the wordmark. */}
        <g
          transform="translate(188 180) scale(4)"
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          <path
            className="brand-stroke"
            pathLength="1"
            stroke="#97baff"
            d="M3 23Q13 1 20 4L52 18Q46 0 38 4L33 6"
          />
          <path
            className="brand-stroke"
            pathLength="1"
            stroke="var(--aqua)"
            d="M29 10L16 18V40L36 51Q45 56 52 40L34 47"
          />
          <path
            className="brand-stroke"
            pathLength="1"
            stroke="var(--gold)"
            d="M2 30L12 48Q17 56 29 50"
          />
          <circle cx="4" cy="30" r="4" fill="var(--gold)" />
          <circle cx="16" cy="18" r="2.7" fill="var(--aqua)" />
          <circle cx="16" cy="40" r="2.7" fill="var(--aqua)" />
        </g>
      </svg>
      {advantages.map(({ x, y, title }, i) => (
        <button
          type="button"
          key={title}
          className="brand-point"
          style={{
            left: x / 6 + "%",
            top: y / 6 + "%",
            animationDelay: 0.58 + i * 0.055 + "s",
          }}
          aria-label={title}
          aria-pressed={active === i}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") select(i);
          }}
          onClick={() => select(i)}
        >
          {String(i + 1).padStart(2, "0")}
        </button>
      ))}
    </div>
  );
}
