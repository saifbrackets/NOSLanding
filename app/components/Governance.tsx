import { colors, fonts, layout } from "../styles/tokens";

type Signer = { color: string; name: string };

const rows: { stage: string; signers: Signer[]; tag: string; tagColor: string; tagBg: string }[] = [
  {
    stage: "SITE APPROVAL",
    signers: [
      { color: colors.blue, name: "OEM Regional Director" },
      { color: colors.amber, name: "Importer Principal" },
    ],
    tag: "REQUIRED",
    tagColor: colors.green,
    tagBg: "rgba(25,186,130,.12)",
  },
  {
    stage: "DESIGN RELEASE",
    signers: [
      { color: colors.blue, name: "OEM Design Lead" },
      { color: colors.amber, name: "Importer Principal" },
    ],
    tag: "REQUIRED",
    tagColor: colors.green,
    tagBg: "rgba(25,186,130,.12)",
  },
  {
    stage: "STD. PUBLISH",
    signers: [{ color: colors.blue, name: "OEM Standards Lead" }],
    tag: "OEM ONLY",
    tagColor: colors.textLightBlue,
    tagBg: "rgba(45,91,255,.13)",
  },
  {
    stage: "AUDIT CLOSE",
    signers: [
      { color: colors.blue, name: "OEM Audit Manager" },
      { color: colors.green, name: "Importer Compliance Lead" },
    ],
    tag: "REQUIRED",
    tagColor: colors.green,
    tagBg: "rgba(25,186,130,.12)",
  },
  {
    stage: "DEVIATION",
    signers: [{ color: colors.blue, name: "OEM Regional Director" }],
    tag: "OEM + EXPIRY",
    tagColor: colors.amber,
    tagBg: "rgba(232,160,32,.12)",
  },
];

export default function Governance() {
  return (
    <section id="gov" style={{ background: colors.bgDarkest, borderTop: `1px solid ${colors.borderDark}` }}>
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
          GOVERNANCE
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 56, alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: 36, lineHeight: 1.15, letterSpacing: "-.03em", fontWeight: 500, color: colors.white, margin: "0 0 24px" }}>
              Built for networks where every stage crosses two signing authorities.
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: colors.textGrayOnDark2, margin: "0 0 16px" }}>
              You set the standard. The importer owns the market. Without a structured signing
              chain, one party acts unilaterally — an OEM approves a site the importer
              hasn&apos;t committed to, or a compliance finding gets lost in the handoff.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: colors.textGrayOnDark2, margin: "0 0 16px" }}>
              Role-switching, scope-filtered access, two-party PAdES signatures, and a full audit
              trail are core to NOS — used the same way at every stage of the lifecycle.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: colors.white, margin: 0, fontWeight: 500 }}>
              One signing investment, used across the entire lifecycle.
            </p>
          </div>
          <div style={{ background: colors.bgDarkCard, overflow: "hidden" }}>
            <div style={{ padding: "14px 20px", borderBottom: "1px solid #1A2030", fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: ".08em", color: colors.textGrayOnDark }}>
              SIGNING CHAIN · APEX MENA NETWORK
            </div>
            {rows.map((r, i) => (
              <div
                key={r.stage}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "14px 20px",
                  borderBottom: i < rows.length - 1 ? `1px solid ${colors.borderDark}` : undefined,
                }}
              >
                <div style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, color: colors.textMonoMid, width: 118, flexShrink: 0 }}>
                  {r.stage}
                </div>
                <div style={{ display: "flex", gap: 6, flex: 1, flexWrap: "wrap" }}>
                  {r.signers.map((s) => (
                    <span
                      key={s.name}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        padding: "4px 9px",
                        background: colors.bgDarkest,
                        fontFamily: fonts.mono,
                        fontSize: 10,
                        fontWeight: 600,
                        color: colors.textGrayOnDark,
                      }}
                    >
                      <span style={{ width: 5, height: 5, background: s.color }} />
                      {s.name}
                    </span>
                  ))}
                </div>
                <span style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 600, color: r.tagColor, background: r.tagBg, padding: "3px 8px" }}>
                  {r.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
