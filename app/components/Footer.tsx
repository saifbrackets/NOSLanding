import { colors, fonts, layout } from "../styles/tokens";

export default function Footer() {
  return (
    <footer style={{ background: colors.bgFooter }}>
      <div
        style={{
          maxWidth: layout.maxWidth,
          margin: "0 auto",
          padding: "40px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: ".03em", color: colors.white, marginBottom: 4 }}>
            NOS
          </div>
          <div style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.textMonoMid }}>
            Facility Lifecycle Platform · by Bracketworks · © 2026
          </div>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          <a href="#hero" style={{ fontSize: 12, color: colors.textMonoMid }}>Privacy</a>
          <a href="#hero" style={{ fontSize: 12, color: colors.textMonoMid }}>Terms</a>
          <a href="#hero" style={{ fontSize: 12, color: colors.textMonoMid }}>Contact</a>
        </div>
      </div>
    </footer>
  );
}
