import { ImageResponse } from "next/og";

export const alt = "TallyRio — Smart US, UK, Canada & Australia Tax, Salary & Business Calculators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#eff3f7",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "12px",
                backgroundColor: "#1b809e",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: "28px",
                fontWeight: 800,
              }}
            >
              TR
            </div>
            <div style={{ display: "flex", fontSize: "42px", fontWeight: 800 }}>
              <span style={{ color: "#1b809e" }}>tally</span>
              <span style={{ color: "#f2690d" }}>rio</span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              border: "2px solid #dee2e6",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "20px",
              fontWeight: 700,
              color: "#1b809e",
            }}
          >
            100% Client-Side Private
          </div>
        </div>

        {/* Main Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "54px", fontWeight: 800, color: "#2c3e50", lineHeight: 1.15 }}>
            Smart US &amp; Global Tax, Salary &amp; Business Calculators
          </div>
          <div style={{ fontSize: "26px", color: "#5a6272", lineHeight: 1.4 }}>
            Instant net pay, 50 US states, UK · Canada (T4/T4A/T2125) · Australia, E-Commerce margins, Solar/EV ROI &amp; AI API costs.
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "14px" }}>
            {["US W-2 & 1099", "UK · CA · AU", "E-Commerce & AI", "EN / FR"].map((tag) => (
              <div
                key={tag}
                style={{
                  backgroundColor: "#262b32",
                  color: "#ffffff",
                  borderRadius: "10px",
                  padding: "10px 20px",
                  fontSize: "20px",
                  fontWeight: 700,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#f2690d" }}>
            tallyrio.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
