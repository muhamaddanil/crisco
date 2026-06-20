import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Preview from "@/components/sections/Preview";
import Partners from "@/components/sections/Partners";
import Features from "@/components/sections/Features";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Steps from "@/components/sections/Steps";
import Reviews from "@/components/sections/Reviews";
import Blog from "@/components/sections/Blog";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <About />
      <Preview />
      <Partners />
      <Features />
      <Pricing />
      <FAQ />
      <Steps />
      <Reviews />
      <Blog />
    </main>
  );
}
