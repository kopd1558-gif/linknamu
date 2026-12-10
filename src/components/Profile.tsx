import Image from "next/image";
import type { Profile as ProfileType } from "@/data/profile";

export default function Profile({ profile }: { profile: ProfileType }) {
  return (
    <section className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={128}
        height={128}
        priority
        unoptimized={profile.image.endsWith(".svg")}
        className="h-32 w-32 rounded-full object-cover ring-4 ring-white shadow-md dark:ring-neutral-800"
      />
      <h1 className="mt-4 text-xl font-bold">{profile.name}</h1>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{profile.bio}</p>
    </section>
  );
}
