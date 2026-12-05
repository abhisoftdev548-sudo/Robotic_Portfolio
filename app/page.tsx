import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Effects from "@/components/ui/Effects";
import Marquee from "@/components/ui/Marquee";
import Panel from "@/components/Panel";
import RobotLayer from "@/components/robot/RobotLayer";
import { panels } from "@/lib/panels";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Connect from "@/components/sections/Connect";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <SmoothScroll>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-card focus:p-3">
        Skip to content
      </a>
      <Effects />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        {[About, Projects, TechStack, Connect, Contact].map((Content, i) => (
          <Panel key={panels[i].id} panel={panels[i]}><Content /></Panel>
        ))}
      </main>
      <Footer />
      <RobotLayer />
    </SmoothScroll>
  );
}
