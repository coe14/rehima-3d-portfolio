const links = [
  ["GitHub", "https://github.com/coe14"],
  ["LinkedIn", "https://www.linkedin.com/in/rehima-yesuf"],
  ["Email", "mailto:rehimayesuf49@gmail.com"],
];

export default function Socials() {
  return (
    <div className="flex gap-6 text-sm">
      {links.map(([label, href]) => (
        <a key={href} href={href} className="hover:underline underline-offset-4">
          {label}
        </a>
      ))}
    </div>
  );
}
