import type { CSSProperties } from "react";
import { colors, fonts } from "../styles/tokens";

type Props = {
  caption: string;
  style?: CSSProperties;
  dark?: boolean;
};

// Stands in for the design tool's drop-in <image-slot> — swap the content
// of this component out for a real <img>/<video> once assets are ready.
export default function ImagePlaceholder({ caption, style, dark = true }: Props) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 16,
        background: dark ? "#0C111B" : colors.bgLight,
        border: `1px dashed ${dark ? colors.borderDark2 : colors.borderLight}`,
        color: dark ? colors.textMonoMid : colors.textFaint,
        fontFamily: fonts.mono,
        fontSize: 11,
        letterSpacing: ".04em",
        ...style,
      }}
    >
      {caption}
    </div>
  );
}
