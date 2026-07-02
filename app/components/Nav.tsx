import { colors, fonts } from "../styles/tokens";

const links = [
  { href: "#lifecycle", label: "Lifecycle" },
  { href: "#seam", label: "How it connects" },
  { href: "#diff", label: "Why NOS" },
  { href: "#live", label: "Getting live" },
  { href: "#demo", label: "Demo" },
];

export default function Nav() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(8,11,17,.86)",
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${colors.borderDark}`,
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "16px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <a href="#hero" style={{ display: "flex", alignItems: "baseline", gap: 9 }}>
          <span style={{ fontSize: 19, fontWeight: 600, letterSpacing: ".02em", color: colors.white }}>
            NOS
          </span>
          <span style={{ fontSize: 12, color: colors.textMonoMid }}>by Bracketworks</span>
        </a>
        <nav style={{ display: "flex", gap: 26 }}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.textGrayOnDark }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.textMonoMid }}>
            22-min walkthrough
          </span>
          <a
            href="#cta"
            style={{
              background: colors.blue,
              color: colors.white,
              fontSize: 13,
              fontWeight: 500,
              padding: "9px 18px",
            }}
          >
            Book a demo
          </a>
        </div>
      </div>
    </header>
  );
}
