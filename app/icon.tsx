import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/**
 * Favicon dynamique : pastille verte money avec un "F" bold.
 */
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
          backgroundImage:
            "linear-gradient(135deg, #0afb66 0%, #00b547 100%)",
          borderRadius: 8,
          color: "#04060a",
          fontSize: 22,
          fontWeight: 800,
        }}
      >
        F
      </div>
    ),
    { ...size },
  );
}
