import { ImageResponse } from "next/og";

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
          background: "#e8f5e9", // soft pastel green
          border: "1px solid #c8e6c9",
          borderRadius: "16px",
          color: "#4caf50",
          fontSize: "22px",
          fontWeight: "400",
          fontFamily: "sans-serif",
        }}
      >
        Z
      </div>
    ),
    { ...size }
  );
}
