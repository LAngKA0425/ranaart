import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  artworks,
  getArtworkById,
  getArtworkImagePath,
  getSpaceImagePaths,
} from "@/data/artworks";

type ArtworkPageProps = {
  params: Promise<{ id: string }>;
};

/**
 * 정적 경로 생성 — 모든 작품 ID에 대해 페이지 생성
 */
export async function generateStaticParams() {
  return artworks.map((artwork) => ({
    id: artwork.id,
  }));
}

export default async function ArtworkDetailPage({ params }: ArtworkPageProps) {
  const { id } = await params;
  const artwork = getArtworkById(id);

  if (!artwork) {
    notFound();
  }

  const spaceImages = getSpaceImagePaths(artwork);

  return (
    <div
      style={{
        paddingBottom: "var(--space-xxl)",
      }}
    >
      {/* ═══════════════════════════════════════════════════════════════
          섹션 1: 작품 단독 — 배경 없이 작품만
      ═══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "var(--header-height)",
          paddingBottom: "var(--space-xl)",
          paddingLeft: "var(--page-margin)",
          paddingRight: "var(--page-margin)",
        }}
      >
        <div
          style={{
            width: "min(600px, 70vw)",
            aspectRatio: artwork.ratio,
            position: "relative",
            boxShadow: "0 20px 80px rgba(0, 0, 0, 0.08)",
          }}
        >
          <Image
            src={getArtworkImagePath(artwork.id, "main")}
            alt={artwork.title}
            fill
            sizes="(max-width: 768px) 90vw, 600px"
            style={{
              objectFit: "contain",
            }}
            priority
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          섹션 2: 벽 라벨 — 작품 정보
      ═══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          paddingLeft: "var(--content-offset)",
          paddingRight: "var(--page-margin)",
          paddingTop: "var(--space-xl)",
          paddingBottom: "var(--space-xxl)",
        }}
      >
        <div
          style={{
            maxWidth: "400px",
          }}
        >
          {/* 작품 제목 */}
          <h1
            style={{
              fontSize: "clamp(26px, 4vw, 36px)",
              fontWeight: 300,
              letterSpacing: "0.03em",
              lineHeight: 1.2,
              color: "var(--ink-deep)",
              marginBottom: "var(--space-lg)",
            }}
          >
            {artwork.title}
          </h1>

          {/* 상세 정보 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-sm)",
              marginBottom: "var(--space-xl)",
            }}
          >
            <DetailRow label="Medium" value={artwork.medium} />
            <DetailRow label="Size" value={artwork.size} />
            <DetailRow label="Year" value={artwork.year} />
          </div>

          {/* 구분선 */}
          <div
            style={{
              width: "24px",
              height: "1px",
              background: "var(--line)",
              marginBottom: "var(--space-lg)",
            }}
          />

          {/* 작품 설명 */}
          <p
            style={{
              fontSize: "14px",
              lineHeight: 2.1,
              color: "var(--ink-muted)",
              marginBottom: "var(--space-xl)",
              maxWidth: "340px",
            }}
          >
            {artwork.description}
          </p>

          {/* 문의 링크 */}
          <a
            href={artwork.contact}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "12px",
              letterSpacing: "0.05em",
              color: "var(--ink-body)",
            }}
          >
            Inquire →
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          섹션 3: 공간 연출 — 작품이 어울리는 공간들
      ═══════════════════════════════════════════════════════════════ */}
      {spaceImages.length > 0 && (
        <section
          style={{
            paddingTop: "var(--space-xl)",
            paddingBottom: "var(--space-xxl)",
          }}
        >
          {/* 섹션 라벨 */}
          <p
            style={{
              fontSize: "10px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--ink-ghost)",
              paddingLeft: "var(--content-offset)",
              marginBottom: "var(--space-lg)",
            }}
          >
            In Space
          </p>

          {/* 공간 이미지들 — 비대칭 배치 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-xl)",
            }}
          >
            {spaceImages.map((src, index) => {
              // 비대칭 레이아웃
              const layouts = [
                { marginLeft: "var(--page-margin)", width: "min(700px, 75vw)" },
                { marginLeft: "15vw", width: "min(550px, 60vw)" },
                { marginLeft: "var(--content-offset)", width: "min(650px, 70vw)" },
                { marginLeft: "8vw", width: "min(500px, 55vw)" },
              ];
              const layout = layouts[index % layouts.length];

              return (
                <div
                  key={index}
                  className="space-image"
                  style={{
                    marginLeft: layout.marginLeft,
                    width: layout.width,
                    aspectRatio: "4 / 3",
                    position: "relative",
                    boxShadow: "0 12px 48px rgba(0, 0, 0, 0.06)",
                  }}
                >
                  <Image
                    src={src}
                    alt={`${artwork.title} in space ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 90vw, 700px"
                    style={{
                      objectFit: "cover",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════
          섹션 4: 내비게이션 — 갤러리 복귀
      ═══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          paddingLeft: "var(--content-offset)",
          paddingRight: "var(--page-margin)",
          paddingTop: "var(--space-xl)",
        }}
      >
        <Link
          href="/gallery"
          style={{
            fontSize: "12px",
            letterSpacing: "0.05em",
            color: "var(--ink-whisper)",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ fontSize: "11px" }}>←</span>
          Back to gallery
        </Link>
      </section>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "var(--space-md)",
      }}
    >
      <span
        style={{
          fontSize: "10px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--ink-whisper)",
          minWidth: "56px",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "13px",
          color: "var(--ink-body)",
          letterSpacing: "0.02em",
        }}
      >
        {value}
      </span>
    </div>
  );
}
