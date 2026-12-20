import type { StepId } from "@/data/process";
function Browser({ wire = false }: { wire?: boolean }) {
  return (
    <g fill="white" stroke="#96b8bf" strokeWidth="1.5">
      <rect x="90" y="43" width="300" height="170" rx="10" />
      <path d="M90 66H390" />
      {[105, 115, 125].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="55"
          r="2.6"
          fill="var(--teal)"
          stroke="none"
        />
      ))}
      <g stroke="none">
        <rect x="105" y="79" width="270" height="117" rx="4" fill="#e3edf1" />
        <path d="M122 109H226M122 125H194" stroke="#8caab3" strokeWidth="7" />
        <rect
          x="259"
          y="90"
          width="100"
          height="94"
          fill="none"
          stroke="#8caab3"
          strokeDasharray="5 4"
        />
        <path d="M259 90L359 184M259 184L359 90" stroke="#8caab3" />
        <g className={wire ? "refined" : undefined}>
          <rect
            x="105"
            y="79"
            width="270"
            height="117"
            rx="4"
            fill="var(--navy)"
          />
          <circle cx="320" cy="129" r="40" fill="var(--teal)" />
          <path d="M258 157L310 103 359 157Z" fill="var(--aqua)" />
          <circle cx="350" cy="104" r="10" fill="var(--gold)" />
          <path d="M124 110H220M124 125H197" stroke="white" strokeWidth="7" />
          <path d="M124 139H216" stroke="#89a0b5" strokeWidth="3" />
          <rect
            x="124"
            y="156"
            width="51"
            height="16"
            rx="4"
            fill="var(--aqua)"
          />
        </g>
      </g>
    </g>
  );
}
function Messages() {
  return (
    <>
      <g className="step-in">
        <path
          d="M87 50Q87 34 103 34H263Q279 34 279 50V111Q279 127 263 127H139L106 150V127H103Q87 127 87 111Z"
          fill="var(--teal)"
        />
        <path
          d="M112 65H250M112 81H220M112 97H176"
          stroke="white"
          strokeWidth="6"
        />
      </g>
      <path
        d="M148 145V171Q148 186 163 186H207"
        className="paper-draw"
        pathLength="1"
        stroke="var(--teal)"
        strokeWidth="3"
        fill="none"
      />
      <g className="step-in" style={{ animationDelay: ".42s" }}>
        <path
          d="M216 120Q216 104 232 104H380Q396 104 396 120V179Q396 195 380 195H377V217L345 195H232Q216 195 216 179Z"
          fill="white"
          stroke="#9bbabf"
        />
        {[278, 305, 332].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy="149"
            r="7"
            fill={i === 2 ? "var(--gold)" : "var(--teal)"}
          />
        ))}
      </g>
    </>
  );
}
function Plan() {
  return (
    <>
      <rect
        x="168"
        y="31"
        width="168"
        height="201"
        rx="12"
        fill="#bddedc"
        transform="rotate(8 252 131)"
      />
      <rect
        x="155"
        y="20"
        width="170"
        height="208"
        rx="12"
        fill="white"
        stroke="#8bacb4"
      />
      <path d="M180 50H266" stroke="var(--ink)" strokeWidth="9" />
      {[81, 119, 157, 195].map((y, i) => (
        <g key={y} transform={"translate(180 " + y + ")"}>
          <rect y="-12" width="21" height="21" rx="4" fill="#def5f1" />
          <path
            className="paper-draw"
            style={{ animationDelay: i * 0.16 + "s" }}
            pathLength="1"
            d="M4 -2L9 3 19 -9"
            stroke="var(--teal)"
            strokeWidth="3"
            fill="none"
          />
          <path d="M35 -3H119" stroke="#91a8b6" strokeWidth="5" />
        </g>
      ))}
    </>
  );
}
function Code() {
  return (
    <>
      <rect x="56" y="42" width="252" height="161" rx="10" fill="var(--navy)" />
      <path d="M77 61H86" stroke="var(--gold)" strokeWidth="6" />
      {[115, 151, 90, 142, 108, 68].map((length, i) => (
        <path
          key={i}
          className="paper-draw"
          style={{ animationDelay: i * 0.1 + "s" }}
          pathLength="1"
          d={`M${i % 3 ? 103 : 81} ${85 + i * 17}h${length}`}
          stroke={["#86b8ef", "#36d6c3", "white"][i % 3]}
          strokeWidth="5"
        />
      ))}
      <g transform="translate(191 65) scale(.62)">
        <Browser />
      </g>
    </>
  );
}
export default function ProcessIllustration({ step }: { step: StepId }) {
  return (
    <svg
      aria-hidden="true"
      className="process-art"
      viewBox="0 0 480 250"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="240" cy="125" r="122" fill="#deeeef" />
      <path
        d="M41 115H102L186 66H374L436 101M44 169L108 206H322L406 160H444"
        stroke="#92bdbd"
        strokeDasharray="4 5"
      />
      <circle cx="41" cy="115" r="5" fill="var(--gold)" />
      <circle cx="444" cy="160" r="5" fill="var(--teal)" />
      {step === "discover" ? (
        <Messages />
      ) : step === "plan" ? (
        <Plan />
      ) : step === "develop" ? (
        <Code />
      ) : (
        <g className={step === "launch" ? "launch-rise" : undefined}>
          <Browser wire={step === "design"} />
          {step === "review" && (
            <>
              <circle
                cx="363"
                cy="179"
                r="42"
                fill="var(--teal)"
                stroke="white"
                strokeWidth="5"
              />
              <path
                className="paper-draw"
                pathLength="1"
                d="M343 180L357 194 384 165"
                stroke="white"
                strokeWidth="7"
              />
            </>
          )}
          {step === "launch" && (
            <g className="step-in" style={{ animationDelay: ".32s" }}>
              <rect
                x="286"
                y="25"
                width="115"
                height="46"
                rx="23"
                fill="var(--aqua)"
              />
              <circle cx="311" cy="48" r="6" fill="var(--teal)" />
              <text
                x="328"
                y="55"
                fontFamily="var(--mono)"
                fontSize="20"
                fill="var(--navy)"
              >
                LIVE
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}
