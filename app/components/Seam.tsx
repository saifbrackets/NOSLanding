import { Fragment } from "react";
import { colors, fonts, layout } from "../styles/tokens";

const statusPills = [
  { dotColor: colors.purple, delay: "0s", label: "STANDARDIZE", tag: "v4.0 PUBLISHED", tagColor: colors.purple, tagBg: "rgba(155,127,240,.12)" },
  { dotColor: colors.green, delay: ".6s", label: "AUDITS", tag: "14 NEW FAILURES", tagColor: colors.red, tagBg: "rgba(229,72,77,.12)" },
  { dotColor: colors.amber, delay: "1.2s", label: "PROJECTS", tag: "8 SPAWNED", tagColor: colors.amber, tagBg: "rgba(232,160,32,.12)" },
  { dotColor: colors.blue, delay: "1.8s", label: "PLANNING", tag: "COVERAGE UPDATED", tagColor: colors.textLightBlue, tagBg: "rgba(45,91,255,.13)" },
];

export default function Seam() {
  return (
    <section id="seam" style={{ background: colors.bgDarkest, borderTop: `1px solid ${colors.borderDark}` }}>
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
          HOW IT ALL CONNECTS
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
          The modules react to each other in real time. That connection is the product.
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: colors.textGrayOnDark2, maxWidth: 560, margin: "0 0 44px" }}>
          It&apos;s not a straight line — it&apos;s a loop. And there are two specific routes the
          loop takes, depending on what the audit finds.
        </p>

        <div style={{ background: colors.bgDarkCard2, overflow: "hidden" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 24px",
              borderBottom: "1px solid #1A2030",
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: colors.white, marginBottom: 3 }}>
                Event trace · screen recording
              </div>
              <div style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.textGrayOnDark }}>
                HQ publishes Apex Retail Standards v4.0 — EV-readiness additions — full cascade
              </div>
            </div>
            <div
              style={{
                fontFamily: fonts.mono,
                fontSize: 11,
                fontWeight: 600,
                color: colors.purple,
                background: "rgba(155,127,240,.12)",
                border: "1px solid rgba(155,127,240,.25)",
                padding: "6px 12px",
                flexShrink: 0,
              }}
            >
              v3.4 → v4.0 · PUBLISH
            </div>
          </div>

          <div style={{ padding: 20, borderBottom: "1px solid #1A2030" }}>
            <img
              src="/seam-cascade-recording.png"
              alt="Standards cascade event trace"
              style={{ display: "block", width: "100%", aspectRatio: "16/9", height: "auto", objectFit: "cover", objectPosition: "left top" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              padding: "16px 24px",
              borderBottom: "1px solid #1A2030",
              gap: 10,
            }}
          >
            {statusPills.map((pill, i) => (
              <Fragment key={pill.label}>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      background: pill.dotColor,
                      animation: `nosBlink 2.4s ease-in-out ${pill.delay} infinite`,
                    }}
                  />
                  <span style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: ".08em", color: colors.white }}>
                    {pill.label}
                  </span>
                  <span
                    style={{
                      fontFamily: fonts.mono,
                      fontSize: 10,
                      fontWeight: 600,
                      color: pill.tagColor,
                      background: pill.tagBg,
                      padding: "3px 8px",
                    }}
                  >
                    {pill.tag}
                  </span>
                </div>
                {i < statusPills.length - 1 && (
                  <span style={{ color: colors.textMonoFaint, fontSize: 13 }}>→</span>
                )}
              </Fragment>
            ))}
          </div>

          <div
            style={{
              padding: "16px 24px",
              borderBottom: "1px solid #1A2030",
              fontFamily: fonts.mono,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: ".1em",
              color: colors.white,
            }}
          >
            TWO FEEDBACK ROUTES — BOTH RUN AUTOMATICALLY
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <div style={{ padding: 24, borderRight: "1px solid #1A2030" }}>
              <div style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: ".08em", color: colors.white, marginBottom: 18 }}>
                LOOP A · AUDIT FAILURE → CAPEX PROJECT
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                <span style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.green, background: "rgba(25,186,130,.12)", padding: "5px 9px" }}>
                  AUDITS
                </span>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <div style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.textMonoMid, lineHeight: 1.45, marginBottom: 5 }}>
                    finding: EV_READY below threshold · capital-grade
                  </div>
                  <div style={{ height: 1, background: colors.borderDark3, position: "relative" }}>
                    <span style={{ position: "absolute", right: -4, top: -8, color: colors.textMonoFaint, fontSize: 11 }}>→</span>
                  </div>
                </div>
                <span style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.amber, background: "rgba(232,160,32,.12)", padding: "5px 9px" }}>
                  PROJECTS
                </span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: colors.textGrayOnDark, margin: 0, paddingTop: 16, borderTop: "1px solid #1A2030" }}>
                EV conversion project created automatically with 6-stage template. Two-party
                sign-off requested. The full context of the audit finding travels with the
                project.
              </p>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: ".08em", color: colors.white, marginBottom: 18 }}>
                LOOP B · CHRONICALLY WEAK SITE → CLOSURE CANDIDATE
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                <span style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.green, background: "rgba(25,186,130,.12)", padding: "5px 9px" }}>
                  AUDITS
                </span>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <div style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.textMonoMid, lineHeight: 1.45, marginBottom: 5 }}>
                    3 consecutive cycles below 60% · remediation stalled
                  </div>
                  <div style={{ height: 1, background: colors.borderDark3, position: "relative" }}>
                    <span style={{ position: "absolute", right: -4, top: -8, color: colors.textMonoFaint, fontSize: 11 }}>→</span>
                  </div>
                </div>
                <span style={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: colors.textLightBlue, background: "rgba(45,91,255,.13)", padding: "5px 9px" }}>
                  PLANNING
                </span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: colors.textGrayOnDark, margin: 0, paddingTop: 16, borderTop: "1px solid #1A2030" }}>
                Site flagged as closure candidate in Network Planning. Five-year opex saving
                calculated net of decommission cost. OEM + importer co-sign required before
                anything moves.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
