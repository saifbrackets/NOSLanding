import { colors, fonts, layout } from "../styles/tokens";

export default function Cta() {
  return (
    <section
      id="cta"
      style={{
        position: "relative",
        overflow: "hidden",
        background: colors.blue,
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.075) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.075) 1px,transparent 1px)",
        backgroundSize: "40px 40px, 40px 40px",
      }}
    >
      <div style={{ maxWidth: layout.maxWidth, margin: "0 auto", padding: "108px 48px", textAlign: "left" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontFamily: fonts.mono,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: ".13em",
            color: "rgba(255,255,255,.85)",
            marginBottom: 28,
          }}
        >
          <span style={{ width: 6, height: 6, background: colors.white }} />
          WATCH ONE FACILITY TRAVEL THE FULL LIFECYCLE
        </div>
        <h2 style={{ fontSize: 64, lineHeight: 1.04, letterSpacing: "-.04em", fontWeight: 600, color: colors.white, margin: "0 0 20px" }}>
          Book a demo
        </h2>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,.85)", maxWidth: 520, margin: "0 0 38px" }}>
          22 minutes. A live regional network end to end: standards, audit, project, plan — with
          real AI firing at every stage. No prep needed.
        </p>
        <a
          href="#cta"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            background: "#fff",
            color: colors.blue,
            fontSize: 16,
            fontWeight: 600,
            padding: "16px 30px",
          }}
        >
          Book a demo →
        </a>
        <div style={{ marginTop: 22, fontSize: 13, color: "rgba(255,255,255,.7)" }}>
          Prefer to start small?{" "}
          <a href="#live" style={{ color: colors.white, textDecoration: "underline", textUnderlineOffset: 3 }}>
            Reach out via email
          </a>
        </div>
      </div>
    </section>
  );
}
