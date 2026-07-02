import { colors, fonts, layout } from "../styles/tokens";

const tools = [
  {
    step: "01 · PLANNING",
    tool: "Excel",
    desc: "Coverage, candidate sites, capex planning",
    knows: "its own cells",
    doesntKnow: "the project it approved",
  },
  {
    step: "02 · CONSTRUCTION",
    tool: "SAP / MS Project",
    desc: "Stages, milestones, budget tracking",
    knows: "this project",
    doesntKnow: "why it exists",
  },
  {
    step: "03 · STANDARDS",
    tool: "PDF from HQ",
    desc: "Criteria, categories, compliance thresholds",
    knows: "the spec",
    doesntKnow: "who's failing it",
  },
  {
    step: "04 · AUDITS",
    tool: "Clipboard / Sheet",
    desc: "On-site findings, non-conformances",
    knows: "what failed",
    doesntKnow: "what to do next",
  },
];

const bullets = [
  "A site approved in a planning deck reaches the project team as an email — stripped of its rationale.",
  "A standards update from HQ takes four to six weeks to reach the retailers it affects, updated by hand.",
  "An audit catches a failure. Fixing it means opening a project in a different tool, from scratch.",
  'No one can answer "what\'s the full state of this facility?" without opening four systems.',
];

export default function Problem() {
  return (
    <section id="problem" style={{ background: colors.bgLight }}>
      <div style={{ maxWidth: layout.maxWidth, margin: "0 auto", padding: "96px 48px" }}>
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: ".14em",
            color: colors.blue,
            marginBottom: 26,
          }}
        >
          THE PROBLEM
        </div>
        <h2
          style={{
            fontSize: 42,
            lineHeight: 1.13,
            letterSpacing: "-.03em",
            fontWeight: 500,
            color: colors.textHeading,
            margin: "0 0 18px",
            maxWidth: 720,
          }}
        >
          Your network runs on four disconnected tools. The facility falls through the gaps
          between them.
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: colors.textBody, maxWidth: 560, margin: "0 0 52px" }}>
          Planning lives in Excel. Construction lives in SAP or MS Project. Standards arrive as a
          PDF from HQ. Audits happen on a clipboard. Each tool knows its own slice. None of them
          knows the facility.
        </p>

        <div
          style={{
            background: colors.red,
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 1,
            overflow: "hidden",
            marginBottom: 18,
          }}
        >
          {tools.map((t) => (
            <div key={t.step} style={{ background: "#fff", padding: 28, display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: ".08em",
                  color: colors.blue,
                  marginBottom: 14,
                }}
              >
                {t.step}
              </div>
              <div style={{ fontSize: 18, fontWeight: 600, color: colors.textHeading, marginBottom: 6 }}>
                {t.tool}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: colors.textBody,
                  lineHeight: 1.55,
                  marginBottom: 16,
                  paddingBottom: 16,
                  borderBottom: `1px solid ${colors.borderLight2}`,
                  height: 62,
                }}
              >
                {t.desc}
              </div>
              <div style={{ fontFamily: fonts.mono, fontSize: 11.5, color: colors.textFaint, lineHeight: 1.7 }}>
                <b style={{ color: colors.textBody, fontWeight: 500 }}>Knows:</b> {t.knows}
                <br />
                <b style={{ color: colors.textBody, fontWeight: 500 }}>Doesn&apos;t know:</b> {t.doesntKnow}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            textAlign: "center",
            fontFamily: fonts.mono,
            fontSize: 11,
            fontWeight: 500,
            color: colors.red,
            marginBottom: 40,
          }}
        >
          ↑ every seam between these tools is where decisions, context, and accountability get
          lost
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {bullets.map((b) => (
            <div
              key={b}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                background: "#fff",
                padding: "16px 18px",
              }}
            >
              <span style={{ width: 6, height: 6, background: colors.red, marginTop: 7, flexShrink: 0 }} />
              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: colors.textDangerBody, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
