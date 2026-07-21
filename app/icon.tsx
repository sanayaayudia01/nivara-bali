import { ImageResponse } from "next/og";

// A code-generated monogram, not a photo or an AI image — the brand's own
// forest/paper tokens, rendered at favicon size. No standalone logo asset
// exists yet (the header wordmark is pure CSS typography); this gives the
// browser tab something on-brand rather than the generic default.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 20,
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
