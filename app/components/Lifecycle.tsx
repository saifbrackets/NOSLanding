import { colors, fonts, layout } from "../styles/tokens";
import { BuildingIcon } from "./icons";

const modules = [
  {
    id: "lc-planning",
    tag: "PLANNING",
    tagColor: colors.blue,
    tagBg: "rgba(45,91,255,.1)",
    num: "01",
    title: "Network Planning",
    desc: "Should we open a site here? Decide to add — or close. Coverage and market share move in real time as you model.",
    bullets: [
      "60-min drive-time coverage, HNWI-weighted",
      "Whitespace heat score (0–100) per cell",
      "OEM + importer co-sign before anything moves",
    ],
    image: "/lifecycle-network-planning.png",
  },
  {
    id: "lc-projects",
    tag: "PROJECTS",
    tagColor: colors.amber,
    tagBg: "rgba(232,160,32,.12)",
    num: "02",
    title: "Project Execution",
    desc: "An approved site becomes a project automatically, stamped with the right template. AI pre-reviews design packs before a human opens them.",
    bullets: [
      "Per-type lifecycles: 8 stages, 4, or 6",
      "AI design-pack pre-review against live standards",
      "Two-party signed gate to release construction",
    ],
    image: "/lifecycle-project-stage-tracker.png",
  },
  {
    id: "lc-standards",
    tag: "STANDARDS",
    tagColor: colors.purple,
    tagBg: "rgba(155,127,240,.12)",
    num: "03",
    title: "Standards",
    desc: "The rulebook every facility must meet. HQ sends a PDF; NOS turns it into structured criteria that cascade to all 42 retailers in ninety seconds.",
    bullets: [
      "PDF ingestion → structured criteria extraction",
      "Network-wide cascade on publish (90 seconds)",
      "All audits pick up new criteria automatically",
    ],
    image: "/lifecycle-standards-compliance.png",
  },
  {
    id: "lc-audits",
    tag: "AUDITS",
    tagColor: colors.green,
    tagBg: "rgba(25,186,130,.12)",
    num: "04",
    title: "Audits",
    desc: "Inspect it on a schedule — on-site and self-reported. AI triages in seconds. Capital-grade findings escalate straight to a project.",
    bullets: [
      "AI photo comparison: this visit vs. last",
      "Self-audit triage with AI pre-screening",
      "Capital findings escalate straight to a project",
    ],
    image: "/lifecycle-compliance-heatmap.png",
  },
];

export default function Lifecycle() {
  return (
    <section id="lifecycle" style={{ background: "#fff" }}>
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
          THE LIFECYCLE
        </div>
        <h2
          style={{
            fontSize: 42,
            lineHeight: 1.1,
            letterSpacing: "-.03em",
            fontWeight: 500,
            color: colors.textHeading,
            margin: "0 0 14px",
          }}
        >
          Every facility is a physical building. NOS manages its entire life.
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: colors.textBody, maxWidth: 560, margin: "0 0 32px" }}>
          A facility is planned, then built as a project, then operates under standards, and
          audits keep it honest for the rest of its life. In that order.
        </p>

        <div
          style={{
            display: "flex",
            gap: 14,
            alignItems: "flex-start",
            background: colors.bgLight,
            padding: "18px 22px",
            marginBottom: 48,
          }}
        >
          <span style={{ flexShrink: 0, marginTop: 1, color: "#525866", display: "inline-flex" }}>
            <BuildingIcon />
          </span>
          <p style={{ fontSize: 14, color: "#5C6473", lineHeight: 1.65, margin: 0 }}>
            The four modules aren&apos;t a random pile of features. They&apos;re the{" "}
            <b style={{ color: colors.textHeading, fontWeight: 600 }}>life stages of a dealership</b>{" "}
            — in order. A facility is <b style={{ color: colors.textHeading, fontWeight: 600 }}>planned</b>,
            then <b style={{ color: colors.textHeading, fontWeight: 600 }}>built as a project</b>, then it{" "}
            <b style={{ color: colors.textHeading, fontWeight: 600 }}>operates under standards</b>, and{" "}
            <b style={{ color: colors.textHeading, fontWeight: 600 }}>audits keep it honest</b> for
            the rest of its life. That sequence is the spine the whole product hangs on.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {modules.map((m) => (
            <div key={m.id} style={{ overflow: "hidden", background: "#fff", outline: "1px solid #E4E6EB" }}>
              <img
                src={m.image}
                alt={m.title}
                style={{
                  display: "block",
                  width: "100%",
                  height: 280,
                  objectFit: "cover",
                  objectPosition: "left top",
                  borderBottom: "1px solid #E4E6EB",
                }}
              />
              <div style={{ padding: 22 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: fonts.mono,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: ".08em",
                      color: m.tagColor,
                      background: m.tagBg,
                      padding: "4px 8px",
                    }}
                  >
                    {m.tag}
                  </span>
                  <span style={{ fontFamily: fonts.mono, fontSize: 18, fontWeight: 600, color: colors.textNumFaint }}>
                    {m.num}
                  </span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: colors.textHeading, marginBottom: 8 }}>
                  {m.title}
                </div>
                <p style={{ fontSize: 12.5, lineHeight: 1.6, color: colors.textBody, margin: "0 0 16px" }}>
                  {m.desc}
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: "14px 0 0",
                    borderTop: "1px solid #EEEFF2",
                    display: "flex",
                    flexDirection: "column",
                    gap: 7,
                  }}
                >
                  {m.bullets.map((b) => (
                    <li key={b} style={{ fontSize: 11.5, color: colors.textBody, lineHeight: 1.5, display: "flex", gap: 7 }}>
                      <span style={{ color: colors.textFaint2 }}>—</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            background: colors.bgLightBlueTint,
            padding: "22px 28px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: colors.textHeading }}>
              ↻&nbsp;&nbsp;The loop closes itself.
            </div>
            <div style={{ fontSize: 13, color: "#5C6473", marginTop: 4 }}>
              A new standard re-evaluates the whole network. A failed audit spawns the project to
              fix it. A market shift reopens the plan.
            </div>
          </div>
          <a
            href="#seam"
            style={{
              background: colors.blue,
              color: colors.white,
              fontSize: 13,
              fontWeight: 500,
              padding: "12px 20px",
              whiteSpace: "nowrap",
            }}
          >
            See one facility go all the way around →
          </a>
        </div>
      </div>
    </section>
  );
}
