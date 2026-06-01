import { Footer, Header, Hero, MainSections } from "@/components/sections";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main>
        <Hero />
        <MainSections />
      </main>
      <Footer />
    </div>
  );
}

