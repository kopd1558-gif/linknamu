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
  image?: string; // public/ 폴더 기준 경로 또는 외부 URL (비워 두면 빈 원으로 표시)
};

export const profile: Profile = {
  name: "고일오",
  bio: "초보 바이브 코더 | 요즘에는 바이브 코딩에 관심이 많아요",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/kopd1558-gif", icon: "💻" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com", icon: "💼" },
  { id: "email", title: "이메일", url: "mailto:kopd1558@gmail.com", icon: "✉️" },
];
