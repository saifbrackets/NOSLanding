import { colors, fonts, layout } from "../styles/tokens";

const rows = [
  {
    without: "Four tools — Excel, SAP, a PDF, a clipboard — each owning one stage",
    withNos: "One platform that owns the whole facility lifecycle",
  },
  {
    without: "Dashboards that report on the network",
    withNos: "A workflow that moves the facility through its life",
  },
  {
    without: "A chat assistant bolted onto an enterprise tool",
    withNos: "AI inside every stage, returning structured results",
  },
  {
    without: "DocuSign plus a spreadsheet log",
    withNos: "Multi-party PAdES signatures, audit-trailed, at every gate",
  },
  {
    without: "Generic project tools forcing one template on every job",
    withNos: "Per-type lifecycles — a closure isn't a greenfield isn't an EV conversion",
  },
  {
    without: "Standards as PDFs and audits on clipboards, disconnected",
    withNos: "Standards as data that drive the audits — findings that become projects",
  },
];

export default function Differentiators() {
  return (
    <section id="diff" style={{ backgroundColor: colors.bgLight }}>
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
          WHY THIS BEATS STITCHED-TOGETHER TOOLS
        </div>
        <h2
          style={{
            fontSize: 42,
            lineHeight: 1.1,
            letterSpacing: "-.03em",
            fontWeight: 500,
            color: colors.textHeading,
            margin: "0 0 48px",
            maxWidth: 680,
          }}
        >
          What you&apos;d otherwise stitch together — and why it doesn&apos;t hold.
        </h2>

        <div style={{ overflow: "hidden", background: "#fff" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: colors.bgLight, borderBottom: "1px solid #E4E6EB" }}>
            <div style={{ padding: "14px 24px", fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: ".1em", color: colors.textFaint, borderRight: "1px solid #E4E6EB", backgroundColor: colors.bgLightBlueTint }}>
              WITHOUT NOS
            </div>
            <div style={{ padding: "14px 24px", fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: ".1em", color: colors.blue, backgroundColor: colors.bgLightBlueTint }}>
              WITH NOS
            </div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.without}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                background: "#fff",
                borderBottom: i < rows.length - 1 ? "1px solid #EEEFF2" : undefined,
              }}
            >
              <div style={{ padding: "18px 24px", fontSize: 13.5, color: colors.textBody, lineHeight: 1.55, borderRight: "1px solid #E4E6EB" }}>
                {r.without}
              </div>
              <div style={{ padding: "18px 24px", fontSize: 13.5, color: colors.textHeading, fontWeight: 500, lineHeight: 1.55 }}>
                {r.withNos}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
