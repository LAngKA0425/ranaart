export default function AboutPage() {
  return (
    <div
      style={{
        paddingLeft: "var(--content-offset)",
        paddingRight: "var(--page-margin)",
        paddingBottom: "var(--space-xxl)",
        paddingTop: "var(--space-lg)",
      }}
    >
      {/* 작가 소개 */}
      <section
        style={{
          maxWidth: "480px",
          marginBottom: "var(--space-xxl)",
        }}
      >
        <p
          style={{
            fontSize: "10px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--ink-ghost)",
            marginBottom: "var(--space-md)",
          }}
        >
          About
        </p>

        <h1
          style={{
            fontSize: "clamp(30px, 5vw, 42px)",
            fontWeight: 300,
            letterSpacing: "0.04em",
            lineHeight: 1.15,
            color: "var(--ink-deep)",
            marginBottom: "var(--space-xl)",
          }}
        >
          Ranaart Studio
        </h1>

        <div
          style={{
            paddingLeft: "var(--space-md)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-lg)",
          }}
        >
          <p
            style={{
              fontSize: "15px",
              lineHeight: 2.1,
              color: "var(--ink-body)",
            }}
          >
            매끈하지 않은 감정의 결을 수집하고,
            <br />
            색의 층으로 기록합니다.
          </p>

          <p
            style={{
              fontSize: "15px",
              lineHeight: 2.1,
              color: "var(--ink-body)",
            }}
          >
            작품은 한 장면이 아니라 한 순간의 온도이며,
            <br />
            관람자가 머무는 동안 그 온도에 천천히 적셔지길 바랍니다.
          </p>

          <p
            style={{
              fontSize: "15px",
              lineHeight: 2.1,
              color: "var(--ink-body)",
            }}
          >
            공간을 밝히는 것은 이미지가 아니라 공기감이라고 믿습니다.
            <br />
            화면을 넓게 비우고, 잔잔한 결들을 놓아두는 이유입니다.
          </p>
        </div>
      </section>

      {/* 구분선 */}
      <div
        style={{
          width: "24px",
          height: "1px",
          background: "var(--line)",
          marginBottom: "var(--space-xl)",
        }}
      />

      {/* 작가 노트 */}
      <section
        style={{
          maxWidth: "400px",
          marginBottom: "var(--space-xxl)",
          paddingLeft: "var(--space-md)",
        }}
      >
        <p
          style={{
            fontSize: "10px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--ink-ghost)",
            marginBottom: "var(--space-md)",
          }}
        >
          Note
        </p>

        <p
          style={{
            fontSize: "14px",
            lineHeight: 2.2,
            color: "var(--ink-muted)",
            fontStyle: "italic",
          }}
        >
          작품이 걸릴 벽과 빛을 상상하며,
          <br />
          전시장과 사적인 공간 모두에서
          <br />
          숨이 고르게 흐르도록 작업합니다.
        </p>
      </section>

      {/* 구분선 */}
      <div
        style={{
          width: "16px",
          height: "1px",
          background: "var(--line)",
          marginBottom: "var(--space-xl)",
        }}
      />

      {/* 문의 안내 */}
      <section
        style={{
          maxWidth: "360px",
          paddingLeft: "var(--space-md)",
        }}
      >
        <p
          style={{
            fontSize: "10px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--ink-ghost)",
            marginBottom: "var(--space-md)",
          }}
        >
          Acquisition
        </p>

        <p
          style={{
            fontSize: "14px",
            lineHeight: 2,
            color: "var(--ink-muted)",
            marginBottom: "var(--space-md)",
          }}
        >
          작품을 둘러싼 모든 요소—공기, 온도, 시선—을 설계하는 것이
          Ranaart의 일입니다.
        </p>

        <a
          href="https://t.me/RrAaNnAaAaRrTt"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "13px",
            letterSpacing: "0.03em",
            color: "var(--ink-body)",
          }}
        >
          Telegram — @RrAaNnAaAaRrTt
        </a>

        <p
          style={{
            fontSize: "11px",
            letterSpacing: "0.02em",
            color: "var(--ink-ghost)",
            fontStyle: "italic",
            marginTop: "8px",
          }}
        >
          For inquiries & acquisition
        </p>
      </section>
    </div>
  );
}
