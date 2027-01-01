import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

export default function ProjectsBtn() {
  return (
    <Link
      href="/work"
      className="group inline-flex items-center gap-4 rounded-full border border-white/40 px-7 py-3 transition-colors hover:border-accent focus-visible:outline-accent"
    >
      View projects
      <HiArrowRight
        className="text-xl text-accent transition-transform group-hover:translate-x-1"
        aria-hidden
      />
    </Link>
  );
}
