import Circles from "@/components/Circles";
import Bulb from "@/components/Bulb";

const projects = [
  { name: "AfyaHome Care", url: "https://afya-delta.vercel.app" },
  { name: "HUDHUD Restaurant" },
  { name: "HASIB" },
  { name: "Wahat Al-Yarmook", url: "https://wahat-alyarmook-theta.vercel.app" },
  { name: "Merchant Pulse" },
];

export default function Work() {
  return (
    <main className="bg-primary/30 h-full overflow-y-auto flex flex-col px-6 py-32">
      <Circles />
      <section className="relative z-10 w-full max-w-2xl mx-auto my-auto space-y-5 md:text-xl">
        <h1 className="h2">Selected projects</h1>
        <ol>
          {projects.map(({ name, url }, index) => (
            <li key={name} className="flex gap-5 items-center border-t border-white/20 py-4">
              <span className="text-accent text-sm">0{index + 1}</span>
              {url ? (
                <a href={url} className="flex flex-1 items-center justify-between hover:underline">
                  {name}<span className="text-sm text-white/60">Visit site</span>
                </a>
              ) : name}
            </li>
          ))}
        </ol>
      </section>
      <Bulb />
    </main>
  );
}
