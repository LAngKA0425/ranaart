import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ranaart",
  description: "침묵하는 전시 공간",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Noto+Serif+KR:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* 벽의 레이어 — 작가의 시간 */}
        <div className="wall-light" aria-hidden="true" />
        <div className="wall-pressure" aria-hidden="true" />
        <div className="wall-dust" aria-hidden="true" />
        <div className="wall-stain" aria-hidden="true" />
        <div className="wall-splash" aria-hidden="true" />

        {/* 전시장 입구 */}
        <header
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            height: "var(--header-height)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingLeft: "var(--page-margin)",
            paddingRight: "var(--page-margin)",
          }}
        >
          <Link
            href="/"
            style={{
              fontSize: "12px",
              fontWeight: 300,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--ink-deep)",
            }}
          >
            Ranaart
          </Link>

          <nav
            style={{
              display: "flex",
              gap: "40px",
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            <Link href="/gallery">Gallery</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>

        {/* 전시 공간 */}
        <main
          style={{
            minHeight: "100vh",
            paddingTop: "var(--header-height)",
          }}
        >
          {children}
        </main>

        {/* Info Desk */}
        <footer
          style={{
            paddingTop: "var(--space-xxl)",
            paddingBottom: "var(--space-xl)",
            paddingLeft: "var(--content-offset)",
            paddingRight: "var(--page-margin)",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "1px",
              background: "var(--line)",
              marginBottom: "var(--space-lg)",
            }}
          />

          <p
            style={{
              fontSize: "10px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--ink-ghost)",
              marginBottom: "var(--space-md)",
            }}
          >
            Info desk
          </p>

          <div style={{ marginBottom: "var(--space-sm)" }}>
            <a
              href="https://t.me/RrAaNnAaAaRrTt"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: "13px",
                letterSpacing: "0.03em",
                color: "var(--ink-muted)",
              }}
            >
              Telegram — @RrAaNnAaAaRrTt
            </a>
          </div>

          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.02em",
              color: "var(--ink-ghost)",
              fontStyle: "italic",
            }}
          >
            For inquiries & acquisition
          </p>

          <p
            style={{
              marginTop: "var(--space-xl)",
              fontSize: "10px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--ink-ghost)",
            }}
          >
            Ranaart
          </p>
        </footer>
      </body>
    </html>
  );
}
