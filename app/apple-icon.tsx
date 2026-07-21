import { ImageResponse } from "next/og";

// Same monogram as icon.tsx, at Apple's recommended touch-icon size —
// see that file for why this is generated rather than a shipped asset.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1F3A34",
          color: "#F8F5F0",
          fontSize: 96,
          fontFamily: "serif",
          fontWeight: 600,
        }}
      >
        N
      </div>
    ),
    { ...size }
  );
}
