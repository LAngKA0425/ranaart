# 작품 이미지 배치 가이드

이 폴더에 작품 이미지를 배치하면 갤러리에 자동으로 표시됩니다.

## 폴더 구조

```
public/artworks/
└── {작품ID}/
    ├── main.jpg          ← 필수: 작품 단독 사진
    ├── space-1.jpg       ← 선택: 공간 연출 사진 1
    ├── space-2.jpg       ← 선택: 공간 연출 사진 2
    ├── space-3.jpg       ← 선택: 공간 연출 사진 3
    └── space-4.jpg       ← 선택: 공간 연출 사진 4
```

## 새 작품 추가 방법

1. `public/artworks/` 에 새 폴더 생성 (예: `006`)
2. `main.jpg` 배치 (필수)
3. 공간 연출 사진 배치 (선택, space-1.jpg ~ space-4.jpg)
4. `data/artworks.ts` 파일에 작품 정보 추가:

```typescript
{
  id: "006",
  title: "작품 제목",
  year: "2025",
  medium: "Oil on canvas",
  size: "50 × 70 cm",
  ratio: "5 / 7",        // 실제 캔버스 비율
  description: "작품 설명 (2~3문장)",
  contact: "https://t.me/아이디",
  spaceImages: 4,        // 공간 연출 사진 개수
}
```

## 이미지 권장 사양

- **main.jpg**: 배경 없는 작품 단독 컷, 1200px 이상 권장
- **space-*.jpg**: 작품이 공간에 걸린 연출 사진, 가로 비율 권장

## 비율 (ratio) 예시

| 캔버스 크기 | ratio 값 |
|------------|----------|
| 3호 (22×27cm) | "11 / 14" |
| 4호 (24×33cm) | "8 / 11" |
| 6호 (32×41cm) | "32 / 41" |
| 8호 (38×46cm) | "19 / 23" |
| 정방형 | "1 / 1" |
