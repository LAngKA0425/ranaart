/**
 * 작품 데이터 중앙 관리
 * 
 * 사용법:
 * 1. public/artworks/{id}/ 폴더에 이미지 배치
 *    - main.jpg (필수) — 작품 단독 컷
 *    - space-1.jpg ~ space-4.jpg (선택) — 공간 연출 사진
 * 2. 아래 배열에 작품 정보 추가
 * 3. 갤러리 & 상세 페이지에 자동 반영
 */

export interface Artwork {
  id: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  /** CSS aspect-ratio 형식: "3 / 4", "4 / 5", "1 / 1" 등 */
  ratio: string;
  /** 작품에 대한 짧은 설명 (2~3문장) */
  description: string;
  /** 문의 링크 (Telegram, Email 등) */
  contact: string;
  /** 공간 연출 사진 개수 (0~5) */
  spaceImages: number;
}

export const artworks: Artwork[] = [
  {
    id: "001",
    title: "Untitled (Blue Trace)",
    year: "2025",
    medium: "Oil on canvas",
    size: "31.5 × 41.5 cm",
    ratio: "3 / 4",
    description: "색이 먼저 말을 거는 순간에 대한 기록. 푸른 흔적이 캔버스 위에서 스스로의 경계를 찾아가는 과정을 담았습니다.",
    contact: "https://t.me/RrAaNnAaAaRrTt",
    spaceImages: 4,
  },
  {
    id: "002",
    title: "Soft Horizon",
    year: "2024",
    medium: "Pigment on linen",
    size: "90 × 120 cm",
    ratio: "3 / 4",
    description: "수평선이 사라지는 지점, 빛과 안개가 구분되지 않는 경계를 탐구합니다.",
    contact: "https://t.me/RrAaNnAaAaRrTt",
    spaceImages: 4,
  },
  {
    id: "003",
    title: "Trace of Light",
    year: "2024",
    medium: "Oil & charcoal",
    size: "60 × 80 cm",
    ratio: "3 / 4",
    description: "빛이 지나간 자리에 남은 그림자의 무게를 기록한 작업입니다.",
    contact: "https://t.me/RrAaNnAaAaRrTt",
    spaceImages: 4,
  },
  {
    id: "004",
    title: "Silent Bloom",
    year: "2023",
    medium: "Acrylic on canvas",
    size: "70 × 90 cm",
    ratio: "7 / 9",
    description: "소리 없이 피어나는 것들에 대한 명상. 색이 형태가 되기 전의 순간을 포착했습니다.",
    contact: "https://t.me/RrAaNnAaAaRrTt",
    spaceImages: 4,
  },
  {
    id: "005",
    title: "Veil Study",
    year: "2023",
    medium: "Graphite & gesso",
    size: "50 × 70 cm",
    ratio: "5 / 7",
    description: "베일처럼 덮인 회색 층 아래 숨겨진 깊이를 드러내는 연구입니다.",
    contact: "https://t.me/RrAaNnAaAaRrTt",
    spaceImages: 4,
  },
];

/**
 * ID로 작품 찾기
 */
export function getArtworkById(id: string): Artwork | undefined {
  return artworks.find((a) => a.id === id);
}

/**
 * 작품 이미지 경로 생성
 */
export function getArtworkImagePath(id: string, type: "main" | `space-${number}`): string {
  return `/artworks/${id}/${type}.jpg`;
}

/**
 * 작품의 모든 공간 연출 이미지 경로 배열
 */
export function getSpaceImagePaths(artwork: Artwork): string[] {
  return Array.from({ length: artwork.spaceImages }, (_, i) => 
    getArtworkImagePath(artwork.id, `space-${i + 1}`)
  );
}
