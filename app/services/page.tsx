import Circles from "@/components/Circles";
import Bulb from "@/components/Bulb";

export default function Services() {
  return (
    <main className="bg-primary/30 h-full overflow-y-auto flex flex-col px-6 py-32">
      <Circles />
      <section className="relative z-10 w-full max-w-2xl mx-auto my-auto space-y-5 md:text-xl">
        <h1 className="h2">What I do</h1>
        <h2 className="text-xl">Web development</h2>
        <p>I build responsive interfaces that make information easy to find on phones and desktops.</p>
        <h2 className="text-xl">Application development</h2>
        <p>I connect interfaces to data and design workflows around the tasks people need to complete.</p>
      </section>
      <Bulb />

    </main>
  );
}
