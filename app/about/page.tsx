import Circles from "@/components/Circles";

export default function About() {
  return (
    <main className="bg-primary/30 h-full overflow-y-auto flex flex-col px-6 py-32">
      <Circles />
      <section className="relative z-10 w-full max-w-2xl mx-auto my-auto space-y-5 md:text-xl">
        <h1 className="h2">About me</h1>
        <p>I am Rehima Yesuf, a software engineer. I build web applications for everyday tasks, from finding care at home to exploring a restaurant menu.</p>
        <p>Open to opportunity</p>
        <a className="underline underline-offset-4" href="mailto:rehimayesuf49@gmail.com">rehimayesuf49@gmail.com</a>
      </section>

    </main>
  );
}
