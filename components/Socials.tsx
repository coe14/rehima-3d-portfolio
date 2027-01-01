import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiEnvelope } from "react-icons/hi2";

const links = [
  ["GitHub", FaGithub, "https://github.com/coe14"],
  ["LinkedIn", FaLinkedin, "https://www.linkedin.com/in/rehima-yesuf"],
  ["Email", HiEnvelope, "mailto:rehimayesuf49@gmail.com"],
] as const;

export default function Socials() {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      {links.map(([label, Icon, href]) => (
        <a key={href} href={href} title={label}
          className={label === "GitHub" ? "bg-accent rounded-full p-1.25 hover:text-white" : "hover:text-accent transition-all duration-300"}>
          <Icon aria-hidden />
          <span className="sr-only">{label}</span>
        </a>
      ))}
    </div>
  );
}
