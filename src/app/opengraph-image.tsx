import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/profile";

// The picture shown when the site's link is shared (WhatsApp, KakaoTalk, LinkedIn…)
export const alt = `PortofoliYou: ${PROFILE.name}'s portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f7f4ef",
          color: "#1c1917",
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 700, display: "flex" }}>PortofoliYou</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 88, fontWeight: 700, display: "flex" }}>Hi, I&apos;m {PROFILE.name}.</div>
          <div style={{ fontSize: 36, color: "#57534e", display: "flex" }}>{PROFILE.intro}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#57534e" }}>
          {["Film", "Animation", "Design", "Content Creation", "Research"].map((c) => (
            <div key={c} style={{ display: "flex", padding: "8px 20px", borderRadius: 12, background: "#ece5d8" }}>
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
