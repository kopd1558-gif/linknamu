// 프로필과 링크 목록을 여기서 수정하세요.
// ⚠️ 지금은 화면 확인용 더미 값입니다. 나중에 실제 내용으로 바꿔 주세요.

export type LinkItem = {
  id: string; // 클릭 수 집계에 쓰이는 고유 키 (바꾸면 집계가 새로 시작됩니다)
  title: string;
  url: string;
  icon?: string; // 이모지 아이콘 (선택)
};

export type Profile = {
  name: string;
  bio: string;
  image: string; // public/ 폴더 기준 경로 또는 외부 URL
};

export const profile: Profile = {
  name: "고피디",
  bio: "초보 바이브코더",
  image: "/profile.svg", // 더미 사진
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com", icon: "💻" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com", icon: "💼" },
  { id: "blog", title: "Blog", url: "https://example.com", icon: "✍️" },
];
