import Image from "next/image";
import type { Profile as ProfileType } from "@/data/profile";

// 사진 아래로 은은하게 떨어지는 따뜻한 그림자로 살짝 떠 있는 느낌을 줍니다.
const photoFrame =
  "h-28 w-28 rounded-full ring-[5px] ring-white/80 shadow-[0_14px_30px_-12px_rgba(140,80,40,0.45)] dark:ring-white/10 dark:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.7)]";

export default function Profile({ profile }: { profile: ProfileType }) {
  return (
    <section className="flex flex-col items-center text-center">
      {profile.image ? (
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={224}
          height={224}
          priority
          unoptimized={profile.image.endsWith(".svg")}
          className={`${photoFrame} bg-white object-cover`}
        />
      ) : (
        // 사진이 없을 때: 같은 크기의 빈 원형 자리
        <div aria-hidden="true" className={`${photoFrame} bg-stone-200 dark:bg-stone-700`} />
      )}
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">{profile.name}</h1>
      <p className="mt-2 max-w-[20rem] text-[15px] [text-wrap:balance] leading-relaxed text-stone-500 dark:text-stone-400">
        {profile.bio}
      </p>
    </section>
  );
}
