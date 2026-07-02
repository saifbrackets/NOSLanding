import { colors, fonts, layout } from "../styles/tokens";
import ImagePlaceholder from "./ImagePlaceholder";

const cards = [
  {
    id: "ai-1",
    tag: "PROJECTS",
    tagColor: colors.amber,
    tagBg: "rgba(232,160,32,.12)",
    title: "Design Pack Pre-Review",
    desc: "Before a reviewer opens a design pack, AI checks it against the live standards version — flagging gaps and non-conformances by category.",
    returnsTo: "RETURNS TO REVIEWER",
    returns: "Gap list by category · Conformance score · Ready / Resubmit verdict",
    placeholder: "Gap-list populating · GIF",
  },
  {
    id: "ai-2",
    tag: "AUDITS",
    tagColor: colors.green,
    tagBg: "rgba(25,186,130,.12)",
    title: "Self-Audit Triage",
    desc: "AI processes a batch of self-audit submissions in seconds: clearing straightforward passes, flagging borderline items for human review.",
    returnsTo: "RETURNS TO COMPLIANCE LEAD",
    returns: "Per-item verdict · Rationale for each flag · Recommended decision",
    placeholder: "Triage queue resolving · GIF",
  },
  {
    id: "ai-3",
    tag: "AUDITS",
    tagColor: colors.green,
    tagBg: "rgba(25,186,130,.12)",
    title: "Photo-to-Photo Comparison",
    desc: "AI compares this visit's photos to the previous audit's, surfacing changes a reviewer might miss across hundreds of images.",
    returnsTo: "RETURNS TO AUDITOR",
    returns: "Diff summary by criterion · New failures since last visit · Improvements confirmed",
    placeholder: "Photo diff overlay · GIF",
  },
  {
    id: "ai-4",
    tag: "STANDARDS",
    tagColor: colors.purple,
    tagBg: "rgba(155,127,240,.12)",
    title: "Standards PDF Ingestion",
    desc: "AI parses the PDF, extracts criteria into structured data, and flags ambiguities for human confirmation before cascade.",
    returnsTo: "RETURNS TO OEM STANDARDS LEAD",
    returns: "Extracted criteria list · Delta vs. prior version · Ambiguities requiring human call",
    placeholder: "PDF parsing to criteria · GIF",
  },
];

export default function AiSection() {
  return (
    <section id="ai" style={{ backgroundColor: colors.bgLight }}>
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
          AI ACROSS THE LIFECYCLE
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
          AI inside every stage. Structured results, not generated text.
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: colors.textBody, maxWidth: 560, margin: "0 0 48px" }}>
          Not a chat assistant bolted onto an enterprise tool — AI embedded at four decision
          points where it removes the most friction.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {cards.map((c) => (
            <div key={c.id} style={{ overflow: "hidden", background: "#fff" }}>
              <ImagePlaceholder
                dark={false}
                caption={c.placeholder}
                style={{ width: "100%", aspectRatio: "16/9", height: "auto", borderBottom: "1px solid #E4E6EB" }}
              />
              <div style={{ padding: 24 }}>
                <span
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: ".06em",
                    color: c.tagColor,
                    background: c.tagBg,
                    padding: "4px 8px",
                  }}
                >
                  {c.tag}
                </span>
                <div style={{ fontSize: 16, fontWeight: 600, color: colors.textHeading, margin: "14px 0 8px" }}>
                  {c.title}
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.6, color: colors.textBody, margin: "0 0 16px" }}>
                  {c.desc}
                </p>
                <div style={{ background: colors.bgLight, padding: "12px 14px" }}>
                  <div style={{ fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: ".1em", color: colors.textFaint, marginBottom: 4 }}>
                    {c.returnsTo}
                  </div>
                  <div style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.textBody, lineHeight: 1.6 }}>
                    {c.returns}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
