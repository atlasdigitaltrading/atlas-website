import { BlogSection } from "@/components/BlogSection";
import { Clients } from "@/components/Clients";
import { DemoForm } from "@/components/DemoForm";
import { EventBanner } from "@/components/EventBanner";
import { Footer } from "@/components/Footer";
import { HashScroll } from "@/components/HashScroll";
import { Hero } from "@/components/Hero";
import { FeaturedIn } from "@/components/FeaturedIn";
import { IntelligenceTeaser } from "@/components/IntelligenceTeaser";
import { NavBar } from "@/components/NavBar";
import { NetworkSection } from "@/components/NetworkSection";
import { Products } from "@/components/Products";
import { Platform } from "@/components/Platform";
import { Solutions } from "@/components/Solutions";
import { WhyAtlas } from "@/components/WhyAtlas";
import { WhyNow } from "@/components/WhyNow";
import { Coverage } from "@/components/Coverage";
import { HowToEngage } from "@/components/HowToEngage";
import { getLatestPosts } from "@/lib/posts";

export default async function Home() {
  const latest = await getLatestPosts(3);

  return (
    <div className="min-h-screen bg-atlas-bg text-atlas-white">
      <HashScroll />
      <NavBar />
      <div className="h-[68px]" aria-hidden />
      <Hero />
      <FeaturedIn />
      <EventBanner />
      <WhyNow />
      <IntelligenceTeaser />
      <Products />
      <NetworkSection />
      <Platform />
      <Solutions />
      <Coverage />
      <Clients />
      <WhyAtlas />
      <BlogSection latest={latest} />
      <HowToEngage />
      <DemoForm />
      <Footer />
    </div>
  );
}
