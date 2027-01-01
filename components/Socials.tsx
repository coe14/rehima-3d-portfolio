import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiEnvelope } from "react-icons/hi2";

const links = [
  ["GitHub", FaGithub, "https://github.com/coe14"],
  ["LinkedIn", FaLinkedin, "https://www.linkedin.com/in/rehima-yesuf"],
  ["Email", HiEnvelope, "mailto:rehimayesuf49@gmail.com"],
] as const;

export default function Socials() {
  return (
    <div className="flex items-center gap-3 lg:gap-5 text-xl">
      {links.map(([label, Icon, href]) => (
        <a
          key={href}
          href={href}
          title={label}
          aria-label={label}
          className="grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:text-accent focus-visible:outline-accent"
        >
          <Icon
            aria-hidden
            className={label === "GitHub" ? "size-8 rounded-full bg-accent p-1.5 text-white" : undefined}
          />
        </a>
      ))}
    </div>
  );
}
