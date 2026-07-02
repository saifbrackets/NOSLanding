import { colors, fonts, layout } from "../styles/tokens";
import ImagePlaceholder from "./ImagePlaceholder";

const stages = [
  { num: "01", label: "PLANNING", color: colors.textMonoFaint, labelColor: colors.textLightBlue },
  { num: "02", label: "PROJECTS", labelColor: colors.amber },
  { num: "03", label: "STANDARDS", labelColor: colors.purple },
  { num: "04", label: "AUDITS", labelColor: colors.green },
];

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(120% 90% at 72% -10%, rgba(45,91,255,.10) 0%, transparent 55%), #0A0E17",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.022) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.022) 1px,transparent 1px)",
        backgroundSize: "auto, 60px 60px, 60px 60px",
      }}
    >
      <div
        style={{
          maxWidth: layout.maxWidth,
          margin: "0 auto",
          padding: "92px 48px 72px",
          display: "grid",
          gridTemplateColumns: "1.08fr .92fr",
          gap: 60,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontFamily: fonts.mono,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: ".13em",
              color: colors.textLightBlue,
              marginBottom: 28,
            }}
          >
            <span style={{ width: 6, height: 6, background: colors.blue }} />
            FACILITY LIFECYCLE PLATFORM · OEM RETAIL NETWORKS
          </div>
          <h1
            style={{
              fontSize: 54,
              lineHeight: 1.07,
              letterSpacing: "-.035em",
              fontWeight: 600,
              color: colors.white,
              margin: "0 0 24px",
            }}
          >
            Right now, the full state of one facility lives across four tools.{" "}
            <span style={{ color: colors.textHeadingAccentBlue }}>
              None of them knows the others exist.
            </span>
          </h1>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              color: colors.textGrayOnDark2,
              maxWidth: 440,
              margin: "0 0 34px",
            }}
          >
            The whole life of every dealer facility — planned, built, run to a standard, and
            audited — on one surface, in one signed audit trail.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a
              href="#cta"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                background: colors.blue,
                color: colors.white,
                fontSize: 14,
                fontWeight: 500,
                padding: "13px 22px",
              }}
            >
              Book a demo · 22-min walkthrough
            </a>
            <a
              href="#lifecycle"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "transparent",
                color: "#C3CEDF",
                fontSize: 14,
                fontWeight: 500,
                padding: "13px 22px",
              }}
            >
              See the full lifecycle ↓
            </a>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              top: -14,
              left: -2,
              fontFamily: fonts.mono,
              fontSize: 10,
              letterSpacing: ".1em",
              color: colors.textMonoFaint,
              zIndex: 2,
            }}
          >
            EXECUTIVE DASHBOARD · OEM REGIONAL DIRECTOR
          </div>
          <ImagePlaceholder
            caption="Drop dashboard screenshot · 16:10 dark UI"
            style={{ width: "100%", height: 400 }}
          />
        </div>
      </div>

      {/* lifecycle strip */}
      <div style={{ borderTop: `1px solid ${colors.borderDark}`, background: colors.bgDark2 }}>
        <div
          style={{
            maxWidth: layout.maxWidth,
            margin: "0 auto",
            padding: "0 48px",
            display: "flex",
            alignItems: "stretch",
          }}
        >
          {stages.map((stage, i) => (
            <div key={stage.label} style={{ display: "contents" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  padding: i === 0 ? "22px 28px 22px 0" : "22px 28px",
                  borderRight: `1px solid ${colors.borderDark}`,
                  flex: 1,
                }}
              >
                <span style={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 600, color: colors.textMonoFaint }}>
                  {stage.num}
                </span>
                <span
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: ".08em",
                    color: stage.labelColor,
                  }}
                >
                  {stage.label}
                </span>
              </div>
              {i < stages.length - 1 && (
                <div style={{ display: "flex", alignItems: "center", padding: "0 18px", color: colors.textMonoFaint, fontSize: 14 }}>
                  →
                </div>
              )}
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", padding: "0 0 0 18px", color: colors.textHeadingAccentBlue, fontSize: 16 }}>
            ↻
          </div>
        </div>
      </div>
    </section>
  );
}
