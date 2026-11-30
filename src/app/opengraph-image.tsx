import { ImageResponse } from "next/og";

export const alt = "Cedars Special Needs Consult — support for children, families and communities";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#f7f6f0",
          color: "#202923",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{
            background: "#174c37",
            borderRadius: "32px",
            color: "#ffffff",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            justifyContent: "center",
            minHeight: "420px",
            padding: "64px 76px",
            width: "100%",
          }}
        >
          <div style={{ color: "#dbe9d8", fontSize: 28, fontWeight: 600 }}>
            CEDARS SPECIAL NEEDS CONSULT
          </div>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.15, maxWidth: 920 }}>
            Every child deserves the opportunity to thrive.
          </div>
          <div style={{ color: "#e4eee2", fontSize: 28 }}>
            Child development · Family support · Inclusive education
          </div>
        </div>
      </div>
    ),
    size,
  );
}

