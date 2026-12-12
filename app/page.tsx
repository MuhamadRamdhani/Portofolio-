import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Story } from "@/components/story/Story";
import { Toolbox } from "@/components/sections/Toolbox";
import { Credentials } from "@/components/sections/Credentials";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/motion/Reveal";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <About />
        <Story />
        <Toolbox />
        <Credentials />
        <Contact />
      </main>
      <Reveal />
    </>
  );
}
