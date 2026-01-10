import Link from "next/link";
import Image from "next/image";
import { artworks, getArtworkImagePath } from "@/data/artworks";

export default function GalleryPage() {
  // 갤러리 레이아웃용 오프셋과 너비 — 비대칭 배치
  const offsets = ["0", "12vw", "4vw", "18vw", "8vw"];
  const widths = ["340px", "300px", "380px", "280px", "320px"];

  return (
    <div
      style={{
        paddingLeft: "var(--content-offset)",
        paddingRight: "var(--page-margin)",
        paddingBottom: "var(--space-xxl)",
        paddingTop: "var(--space-lg)",
      }}
    >
      {/* 전시실 안내 */}
      <div
        style={{
          marginBottom: "var(--space-xxl)",
          maxWidth: "360px",
        }}
      >
        <p
          style={{
            fontSize: "10px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--ink-ghost)",
            marginBottom: "var(--space-sm)",
          }}
        >
          Gallery
        </p>
        <h1
          style={{
            fontSize: "clamp(26px, 4vw, 34px)",
            fontWeight: 300,
            letterSpacing: "0.03em",
            color: "var(--ink-deep)",
          }}
        >
          Current selection
        </h1>
      </div>

      {/* 작품들 — 비대칭 배치 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-xxl)",
        }}
      >
        {artworks.map((work, index) => (
          <article
            key={work.id}
            className="gallery-item"
            style={{
              marginLeft: offsets[index % 5],
              maxWidth: widths[index % 5],
            }}
          >
            <Link href={`/artwork/${work.id}`}>
              <div
                className="artwork-frame"
                style={{
                  width: "100%",
                  aspectRatio: work.ratio,
                  position: "relative",
                  boxShadow: "var(--shadow-float)",
                  marginBottom: "var(--space-md)",
                  background: "var(--wall)",
                }}
              >
                <Image
                  src={getArtworkImagePath(work.id, "main")}
                  alt={work.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  style={{
                    objectFit: "contain",
                  }}
                />
              </div>
            </Link>

            {/* 벽 라벨 */}
            <p
              style={{
                fontSize: "14px",
                letterSpacing: "0.02em",
                color: "var(--ink-deep)",
                marginBottom: "6px",
              }}
            >
              {work.title}
            </p>

            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.03em",
                color: "var(--ink-muted)",
                marginBottom: "var(--space-sm)",
              }}
            >
              {work.medium}
              <span style={{ margin: "0 8px", opacity: 0.35 }}>·</span>
              {work.size}
            </p>

            <a
              href={work.contact}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: "11px",
                letterSpacing: "0.04em",
                color: "var(--ink-whisper)",
                fontStyle: "italic",
              }}
            >
              Inquire
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
