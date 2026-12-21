"use client";
import { useInView } from "motion/react";
import { useRef } from "react";

function Brief() {
  return (
    <g className="collab-part brief">
      <rect
        x="28"
        y="83"
        width="180"
        height="213"
        rx="10"
        fill="#102b48"
        stroke="#426782"
      />
      <path d="M49 111H122" stroke="#e9f4ff" strokeWidth="8" />
      {[145, 179, 213].map((y, i) => (
        <g key={y} transform={`translate(49 ${y})`}>
          <rect y="-10" width="17" height="17" rx="4" stroke="#36d6c3" />
          <path d="M4 -2l4 4 8 -11" stroke="#36d6c3" strokeWidth="2.5" />
          <path
            d={`M30 -1h${i === 1 ? 48 : 70}`}
            stroke="#83a0bb"
            strokeWidth="5"
          />
        </g>
      ))}
      <g className="collab-chat">
        <path
          d="M11 264q0 -10 10 -10h92q10 0 10 10v32q0 10 -10 10H48L24 322v-16h-3q-10 0 -10 -10Z"
          fill="#36d6c3"
        />
        {[46, 66, 86].map((x) => (
          <circle key={x} cx={x} cy="280" r="4" fill="#071426" />
        ))}
        <path
          d="M89 312q0 -8 8 -8h76q8 0 8 8v24q0 8 -8 8h-5v13l-20 -13H97q-8 0 -8 -8Z"
          fill="#dfedfa"
        />
        <path d="M106 324h55" stroke="#426782" strokeWidth="4" />
      </g>
    </g>
  );
}
function Website() {
  return (
    <g className="collab-part website">
      <rect
        x="172"
        y="118"
        width="370"
        height="274"
        rx="13"
        fill="#f7f9fc"
        stroke="#9db9cd"
      />
      <path d="M172 150H542" stroke="#c2d4e0" />
      {["#176b72", "#36d6c3", "#e5b81b"].map((color, i) => (
        <circle key={color} cx={192 + i * 13} cy="134" r="3.5" fill={color} />
      ))}
      <rect x="281" y="130" width="152" height="8" rx="4" fill="#dbe5ee" />
      <path
        d="M195 170h38M406 170h20M440 170h20M474 170h24"
        stroke="#142D54"
        strokeWidth="5"
      />
      <rect x="190" y="188" width="334" height="132" rx="5" fill="#102a43" />
      <g className="collab-finish">
        <circle cx="449" cy="255" r="54" fill="#176b72" />
        <path d="M361 300L435 217 492 300Z" fill="#36d6c3" />
        <path d="M395 300L462 246 507 300Z" fill="#99eee0" />
        <circle cx="484" cy="216" r="11" fill="#e5b81b" />
        <path d="M213 222h109M213 240h81" stroke="white" strokeWidth="9" />
        <path d="M213 258h92" stroke="#9db9cd" strokeWidth="4" />
        <rect x="211" y="277" width="58" height="19" rx="5" fill="#36d6c3" />
        {[191, 306, 421].map((x) => (
          <g key={x}>
            <rect x={x} y="336" width="30" height="30" rx="5" fill="#c5ebe7" />
            <path
              d={`M${x + 40} 345h51m-51 11h37`}
              stroke="#859bb2"
              strokeWidth="4"
            />
          </g>
        ))}
      </g>
      <g className="collab-tools">
        <rect
          x="291"
          y="64"
          width="138"
          height="40"
          rx="9"
          fill="#183958"
          stroke="#476783"
        />
        <path d="M310 74l5 21 5 -9 10 -4Z" fill="white" />
        <path d="M348 77h16m-8 0v15m-4 0h8" stroke="#c9ddea" strokeWidth="2" />
        <rect
          x="382"
          y="77"
          width="14"
          height="14"
          rx="2"
          stroke="#36d6c3"
          strokeWidth="2"
        />
        <circle cx="413" cy="84" r="5" fill="#e5b81b" />
      </g>
    </g>
  );
}
function Engineering() {
  return (
    <g className="collab-part engineering">
      <rect
        x="490"
        y="288"
        width="214"
        height="151"
        rx="10"
        fill="#0d2038"
        stroke="#53768c"
      />
      <path d="M490 318H704" stroke="#436079" />
      <path
        d="M514 298l-5 5 5 5m15 -10 5 5 -5 5m-6 -11 -4 12"
        stroke="#36d6c3"
        strokeWidth="2"
      />
      <text
        x="656"
        y="309"
        fontFamily="var(--mono)"
        fontSize="14"
        fill="#a7bdcf"
      >
        API
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g
          key={i}
          transform={`translate(${i % 4 ? 532 : 510} ${338 + i * 19})`}
          strokeWidth="5"
        >
          <path d="M0 0h26" stroke={i % 2 ? "#e5b81b" : "#36d6c3"} />
          <path d={`M38 0h${i === 2 ? 42 : 64}`} stroke="#809ebc" />
        </g>
      ))}
      <path d="M657 288v-62h-29" stroke="#36d6c3" strokeWidth="2" />
      <circle cx="657" cy="263" r="4" fill="#e5b81b" />
      <g fill="#123856" stroke="#7ceade" strokeWidth="2">
        <path d="M566 169v55a36 12 0 0 0 72 0v-55" />
        <ellipse cx="602" cy="169" rx="36" ry="12" />
        <path d="M566 187a36 12 0 0 0 72 0M566 205a36 12 0 0 0 72 0" />
      </g>
    </g>
  );
}
export default function TeamCollaboration() {
  const ref = useRef<SVGSVGElement>(null);
  const started = useInView(ref, { once: true, amount: 0.25 });
  return (
    <svg
      ref={ref}
      className="collaboration"
      data-started={started}
      viewBox="0 0 720 500"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g
        className="collab-guides"
        stroke="#5a8499"
        opacity=".35"
        strokeDasharray="3 8"
      >
        <rect x="116" y="44" width="486" height="410" rx="15" />
        <path d="M0 134H720M0 366H720M222 0V500M498 0V500" />
      </g>
      <g stroke="var(--aqua)" strokeWidth="2">
        <path
          className="collab-wire"
          pathLength="1"
          d="M102 84V54Q102 44 112 44H350Q360 44 360 54V64"
        />
        <path
          className="collab-wire"
          pathLength="1"
          d="M429 84H592Q602 84 602 94V157"
        />
        <path
          className="collab-wire"
          pathLength="1"
          d="M614 439V453Q614 463 604 463H370Q360 463 360 453V393"
        />
      </g>
      <Brief />
      <Website />
      <Engineering />
      <g fill="var(--gold)" className="collab-points">
        {[
          [102, 44],
          [360, 44],
          [602, 84],
          [614, 463],
          [360, 463],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="5"
            style={{ animationDelay: 1.1 + i * 0.12 + "s" }}
          />
        ))}
      </g>
    </svg>
  );
}
