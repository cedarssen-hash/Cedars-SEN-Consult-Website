import { ImageResponse } from "next/og";

export const alt = "Cedars Special Needs Consult — practical support for every learner";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #103d22 0%, #15552d 62%, #2b7043 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px", color: "#ffbf00", fontSize: 24, fontWeight: 700, letterSpacing: 3 }}>
          CEDARS SPECIAL NEEDS CONSULT
        </div>
        <div style={{ display: "flex", maxWidth: "950px", flexDirection: "column", gap: "22px" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.12 }}>
            Every child deserves the opportunity to thrive.
          </div>
          <div style={{ color: "#e7efe9", fontSize: 28 }}>
            Practical information and support for children and the people around them.
          </div>
        </div>
        <div style={{ display: "flex", width: "108px", height: "8px", borderRadius: "8px", background: "#ffbf00" }} />
      </div>
    ),
    { ...size },
  );
}
