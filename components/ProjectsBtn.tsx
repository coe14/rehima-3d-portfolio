import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

export default function ProjectsBtn() {
  return (
    <Link
      href="/work"
      aria-label="My projects"
      className="group relative grid size-[clamp(8rem,21dvh,11.5625rem)] place-items-center rounded-full bg-circle-star bg-contain bg-center bg-no-repeat focus-visible:outline-accent"
    >
      <Image
        src="/rounded-text.png"
        alt=""
        width={141}
        height={148}
        loading="eager"
        className="h-auto w-[76%] select-none motion-safe:animate-spin-slow"
      />
      <HiArrowRight
        aria-hidden
        className="absolute text-4xl motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
      />
    </Link>
  );
}
