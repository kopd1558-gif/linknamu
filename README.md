# 🌳 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 기능
- 프로필 (이름 · 한 줄 소개 · 원형 프로필 사진)
- 링크 카드 목록
- 다크모드 토글 (시스템 설정 따름, 선택은 브라우저에 저장)
- 링크별 클릭 수 집계 (MongoDB Atlas)

## 시작하기
```bash
npm install
cp .env.example .env.local   # MONGODB_URI 입력
npm run dev                  # http://localhost:3000
```
`MONGODB_URI`가 없어도 페이지는 뜨지만, 클릭 수는 저장되지 않습니다.

## 내 정보로 바꾸기
- 프로필·링크: `src/data/profile.ts`
- 프로필 사진: `public/` 에 이미지를 넣고 `profile.image` 경로 수정

## 배포 (Vercel)
Vercel 프로젝트의 Environment Variables 에 `MONGODB_URI`, `MONGODB_DB` 를 추가하세요.
