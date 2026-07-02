import { colors, fonts, layout } from "../styles/tokens";

const stats = [
  { value: "90s", valueColor: colors.textLightBlue, label: "Standards cascade to all retailers", sub: "vs. 4–6 weeks manually" },
  { value: "6–8w", valueColor: colors.green, label: "Single-market pilot live from signed scope", sub: "2 engineers + 1 data lead" },
  { value: "4→1", valueColor: colors.amber, label: "Disconnected tools replaced", sub: "Excel · SAP · PDF · Clipboard" },
  { value: "42", valueColor: colors.purple, label: "Retailers updated in a single publish", sub: "6 importers · 6 countries" },
  { value: "0", valueColor: colors.white, label: "Audit findings that sit on a list", sub: "capital findings escalate automatically" },
];

export default function Outcomes() {
  return (
    <section
      id="outcomes"
      style={{ background: colors.bgDarkest, borderTop: `1px solid ${colors.borderDark}`, borderBottom: `1px solid ${colors.borderDark}` }}
    >
      <div
        style={{
          maxWidth: layout.maxWidth,
          margin: "0 auto",
          padding: "0 48px",
          display: "grid",
          gridTemplateColumns: "repeat(5,1fr)",
        }}
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            style={{
              padding: i === 0 ? "48px 24px 48px 0" : i === stats.length - 1 ? "48px 0 48px 24px" : "48px 24px",
              textAlign: "left",
              borderRight: i < stats.length - 1 ? `1px solid ${colors.borderDark}` : undefined,
            }}
          >
            <div style={{ fontFamily: fonts.mono, fontSize: 34, fontWeight: 600, letterSpacing: "-.03em", color: s.valueColor, lineHeight: 1, marginBottom: 12 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 13, color: colors.white, lineHeight: 1.45, marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.textMonoMid }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
