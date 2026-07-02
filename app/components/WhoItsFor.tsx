import { colors, fonts, layout } from "../styles/tokens";

const personas = [
  {
    initials: "MA",
    name: "OEM Regional Director",
    org: "Apex MENA · OEM",
    orgColor: colors.textLightBlue,
    tag: "STRATEGIC",
    tagColor: colors.textLightBlue,
    tagBg: "rgba(45,91,255,.13)",
    body: "You approve decisions that cross six countries and six importers. The intelligence that drove the decision and the sign-off live in separate systems — or your inbox.",
    calloutBorder: colors.blue,
    callout:
      "NOS gives you one surface: network state, pending approvals, and the signed record of every gate — without opening a second tool.",
  },
  {
    initials: "FK",
    name: "Importer Principal",
    org: "Northern Star Motors",
    orgColor: colors.amber,
    tag: "OPERATIONAL",
    tagColor: colors.amber,
    tagBg: "rgba(232,160,32,.13)",
    body: "You're responsible for your retailers' compliance, your market's projects, and your capex against what HQ approved — but your view is filtered through reports you didn't write.",
    calloutBorder: colors.amber,
    callout:
      "NOS scopes everything to your market: your retailers, your projects, your compliance gap — with actions, not just reports.",
  },
  {
    initials: "AI",
    name: "Importer Compliance Lead",
    org: "Pearl Motor Group",
    orgColor: colors.green,
    tag: "COMPLIANCE",
    tagColor: colors.green,
    tagBg: "rgba(25,186,130,.13)",
    body: "You run self-audit cycles across a portfolio of retailers. Chasing submissions, triaging findings, and escalating capital-grade failures currently happens in email threads.",
    calloutBorder: colors.green,
    callout:
      "NOS runs the cycle for you: AI triages submissions, flags what needs human review, and escalates findings directly to a project — not an email.",
  },
];

export default function WhoItsFor() {
  return (
    <section id="who" style={{ background: colors.bgDarkest, borderTop: `1px solid ${colors.borderDark}` }}>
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
          WHO IT&apos;S FOR
        </div>
        <h2
          style={{
            fontSize: 42,
            lineHeight: 1.1,
            letterSpacing: "-.03em",
            fontWeight: 500,
            color: colors.white,
            margin: "0 0 14px",
          }}
        >
          One platform. Three roles. One aligned network.
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: colors.textGrayOnDark2, maxWidth: 520, margin: "0 0 48px" }}>
          NOS surfaces different things depending on who you are — the same data, scoped to your
          authority.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {personas.map((p) => (
            <div key={p.name} style={{ background: colors.bgDarkCard, padding: 28 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 20,
                  paddingBottom: 20,
                  borderBottom: "1px solid #1A2030",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    background: colors.bgDarkCard2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: fonts.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: colors.textGrayOnDark,
                    flexShrink: 0,
                  }}
                >
                  {p.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: colors.white, lineHeight: 1.3 }}>
                    {p.name}
                  </div>
                  <div style={{ fontFamily: fonts.mono, fontSize: 11, color: p.orgColor }}>{p.org}</div>
                </div>
                <span
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 10,
                    fontWeight: 600,
                    color: p.tagColor,
                    background: p.tagBg,
                    padding: "4px 8px",
                  }}
                >
                  {p.tag}
                </span>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: colors.textGrayOnDark, margin: "0 0 18px" }}>
                {p.body}
              </p>
              <div
                style={{
                  fontSize: 13.5,
                  lineHeight: 1.6,
                  color: "#D4DEEC",
                  padding: "13px 15px",
                  background: colors.bgDarkCard2,
                  borderLeft: `2px solid ${p.calloutBorder}`,
                }}
              >
                {p.callout}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
