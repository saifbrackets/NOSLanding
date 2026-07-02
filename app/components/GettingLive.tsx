import { colors, fonts, layout } from "../styles/tokens";
import { ChartIcon, DocumentIcon, ExportIcon, LockIcon, UsersIcon } from "./icons";

const timeline = [
  {
    week: "Wk 1–2",
    title: "Data scoping",
    detail: "DMS export · standards loaded · signing chain mapped",
    tag: "SETUP",
    tagColor: colors.textLightBlue,
    tagBg: "rgba(45,91,255,.1)",
  },
  {
    week: "Wk 3–4",
    title: "Market volume feed + retailer profiles",
    detail: "Coverage model running · compliance baselines set",
    tag: "INTEGRATION",
    tagColor: colors.textLightBlue,
    tagBg: "rgba(45,91,255,.1)",
  },
  {
    week: "Wk 5–6",
    title: "Pilot run with your team",
    detail: "One audit cycle end-to-end · signing chain tested",
    tag: "PILOT",
    tagColor: colors.amber,
    tagBg: "rgba(232,160,32,.12)",
  },
  {
    week: "Wk 7–8",
    title: "Live on your market",
    detail: "Full access · stages added as trust builds",
    tag: "LIVE",
    tagColor: colors.green,
    tagBg: "rgba(25,186,130,.12)",
  },
];

const bring = [
  { Icon: ExportIcon, title: "DMS export", detail: "Retailer list, formats, locations, UIO data" },
  { Icon: DocumentIcon, title: "Standards PDF", detail: "Your current retail standards document" },
  { Icon: ChartIcon, title: "Market volume feed", detail: "Registration or sales data by geography" },
  { Icon: LockIcon, title: "Signing chain", detail: "Named roles and authorities per gate" },
  { Icon: UsersIcon, title: "Two contacts", detail: "A network analyst + an IT contact on your side" },
];

export default function GettingLive() {
  return (
    <section id="live" style={{ background: colors.bgLight }}>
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
          GETTING LIVE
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
          Live on your network in 6–8 weeks from signed scope.
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: colors.textBody, maxWidth: 560, margin: "0 0 48px" }}>
          Scoped integration, not a research project. Start with planning, or start with
          standards-and-audit, and add stages as trust builds.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
          <div style={{ background: "#fff", overflow: "hidden" }}>
            <div style={{ padding: "14px 20px", borderBottom: "1px solid #EEEFF2", fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: ".08em", color: colors.textFaint }}>
              SINGLE-MARKET PILOT · WEEK BY WEEK
            </div>
            {timeline.map((t, i) => (
              <div
                key={t.week}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  padding: "16px 20px",
                  borderBottom: i < timeline.length - 1 ? "1px solid #EEEFF2" : undefined,
                }}
              >
                <div style={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: colors.blue, width: 54, flexShrink: 0, paddingTop: 2 }}>
                  {t.week}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: colors.textHeading, marginBottom: 3 }}>{t.title}</div>
                  <div style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.textFaint, lineHeight: 1.5 }}>{t.detail}</div>
                </div>
                <span style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 600, color: t.tagColor, background: t.tagBg, padding: "3px 8px" }}>
                  {t.tag}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gap: 0 }}>
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: ".08em",
                color: colors.textFaint,
                marginBottom: 14,
                height: 42,
                padding: "14px 20px",
                backgroundColor: "#FFFFFF",
              }}
            >
              WHAT YOU BRING
            </div>
            {bring.map(({ Icon, title, detail }) => (
              <div key={title} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 16px", background: "#fff" }}>
                <div style={{ width: 30, height: 30, background: colors.bgLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#525866" }}>
                  <Icon />
                </div>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: colors.textHeading, marginBottom: 2 }}>{title}</div>
                  <div style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.textFaint }}>{detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
