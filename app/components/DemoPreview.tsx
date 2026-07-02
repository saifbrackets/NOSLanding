import { colors, fonts, layout } from "../styles/tokens";

const steps = [
  {
    n: "1",
    title: "Standards update cascades across 42 retailers",
    time: "MIN 1–6",
    detail: "HQ uploads v4.0. One publish. Heatmap updates in real time across the full network.",
  },
  {
    n: "2",
    title: "Audit catches the new failure — AI fires",
    time: "MIN 7–12",
    detail: "AI triages the batch in seconds. One capital-grade finding. Watch it escalate.",
  },
  {
    n: "3",
    title: "The finding becomes a project — automatically",
    time: "MIN 13–17",
    detail: "Capital finding routes to a new project with the right template. Full audit context travels with it.",
  },
  {
    n: "4",
    title: "A fresh site — planned, modelled, co-signed",
    time: "MIN 18–22",
    detail: "Eastern Province whitespace. Drop the candidate. OEM and importer sign. Site enters the queue.",
  },
];

export default function DemoPreview() {
  return (
    <section id="demo" style={{ background: colors.bgDarkest, borderTop: `1px solid ${colors.borderDark}` }}>
      <div style={{ maxWidth: layout.maxWidth, margin: "0 auto", padding: "96px 48px" }}>
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: ".14em",
            color: colors.textLightBlue,
            marginBottom: 26,
          }}
        >
          WHAT YOU&apos;LL SEE
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40, marginBottom: 48, flexWrap: "wrap" }}>
          <div>
            <h2 style={{ fontSize: 42, lineHeight: 1.1, letterSpacing: "-.03em", fontWeight: 500, color: colors.white, margin: "0 0 12px" }}>
              22 minutes. One regional network, end to end.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: colors.textGrayOnDark2, margin: 0 }}>
              Live on a reference network. Then mapped to yours.
            </p>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontFamily: fonts.mono, fontSize: 30, fontWeight: 600, color: colors.textLightBlue, letterSpacing: "-.03em" }}>
              22 min
            </div>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.textGrayOnDark }}>No prep needed</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {steps.map((s) => (
            <div key={s.n} style={{ background: colors.bgDarkCard2, overflow: "hidden" }}>
              <div style={{ padding: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 10 }}>
                  <div style={{ width: 24, height: 24, background: colors.bgDarkest, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.textGrayOnDark, flexShrink: 0 }}>
                    {s.n}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: colors.white, flex: 1, lineHeight: 1.35 }}>{s.title}</div>
                  <div style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 600, color: colors.textMonoMid, flexShrink: 0 }}>{s.time}</div>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: colors.textGrayOnDark, margin: 0, position: "relative", left: 36, width: 460 }}>
                  {s.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
