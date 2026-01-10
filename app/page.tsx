import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "calc(100vh - var(--header-height))",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingLeft: "var(--content-offset)",
        paddingRight: "var(--page-margin)",
        paddingTop: "var(--space-lg)",
        paddingBottom: "var(--space-xl)",
      }}
    >
      {/* 프레임 */}
      <div
        className="frame"
        style={{
          width: "min(300px, 42vw)",
          aspectRatio: "3 / 4",
          boxShadow: "var(--shadow-float)",
          marginBottom: "var(--space-xl)",
        }}
      >
        <div className="frame-inner" />
      </div>

      {/* 캡션 */}
      <div
        style={{
          maxWidth: "380px",
          marginBottom: "var(--space-xl)",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 46px)",
            fontWeight: 300,
            letterSpacing: "0.05em",
            lineHeight: 1.1,
            color: "var(--ink-deep)",
            marginBottom: "var(--space-md)",
          }}
        >
          Ranaart
        </h1>

        <p
          style={{
            fontSize: "14px",
            lineHeight: 2,
            color: "var(--ink-body)",
            paddingLeft: "var(--space-md)",
            maxWidth: "300px",
          }}
        >
          조용한 감정을 그리는 공간.
          <br />
          색이 먼저 전하는 잔상을 담습니다.
        </p>
      </div>

      {/* 동선 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <div
          style={{
            width: "24px",
            height: "1px",
            background: "var(--line)",
            marginBottom: "10px",
          }}
        />

        <Link
          href="/gallery"
          style={{
            fontSize: "13px",
            letterSpacing: "0.04em",
            color: "var(--ink-body)",
          }}
        >
          Enter the gallery<span style={{ marginLeft: "10px", opacity: 0.5 }}>→</span>
        </Link>

        <Link
          href="/about"
          style={{
            fontSize: "13px",
            letterSpacing: "0.04em",
            color: "var(--ink-muted)",
          }}
        >
          About the artist
        </Link>

        <a
          href="https://t.me/RrAaNnAaAaRrTt"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "13px",
            letterSpacing: "0.04em",
            color: "var(--ink-whisper)",
            marginTop: "6px",
          }}
        >
          Inquiries<span style={{ margin: "0 8px", opacity: 0.4 }}>→</span>Telegram @RrAaNnAaAaRrTt
        </a>
      </div>
    </div>
  );
}
