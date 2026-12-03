import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/profile";

export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function OpenGraphImage() {
  const photoBuffer = await readFile(
    join(process.cwd(), "public", "profile.png")
  );
  const photoSrc = `data:image/png;base64,${photoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0B1120",
          color: "#F8FAFC",
          padding: "56px 64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 85% 20%, rgba(59,130,246,0.28), transparent 42%), radial-gradient(circle at 10% 90%, rgba(37,99,235,0.18), transparent 40%)",
          }}
        />

        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 48,
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              flex: 1,
              maxWidth: 680,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 20,
                letterSpacing: 3,
                color: "#3B82F6",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              {siteConfig.location}
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 68,
                  fontWeight: 700,
                  letterSpacing: -1.5,
                  lineHeight: 1.05,
                }}
              >
                {siteConfig.name}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 14,
                  fontSize: 30,
                  color: "#CBD5E1",
                  lineHeight: 1.3,
                }}
              >
                {siteConfig.title}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 20,
                  fontSize: 22,
                  color: "#94A3B8",
                  lineHeight: 1.4,
                  maxWidth: 620,
                }}
              >
                React.js · Next.js · Node.js · MERN · Shopify integrations
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 20,
                color: "#94A3B8",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: "#22C55E",
                }}
              />
              {siteConfig.availability}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              width: 320,
              height: 400,
              borderRadius: 18,
              overflow: "hidden",
              border: "1px solid #263449",
              boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
              flexShrink: 0,
            }}
          >
            <img
              src={photoSrc}
              alt=""
              width={320}
              height={400}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 18%",
              }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
