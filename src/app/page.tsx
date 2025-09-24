import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { EpisodesSection } from "@/components/episodes-section";
import { SubscribeSection } from "@/components/subscribe-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-neutral-950 text-white">
      <HeroSection />
      <AboutSection />
      <EpisodesSection />
      <SubscribeSection />
      <Footer />
    </main>
  );
}
