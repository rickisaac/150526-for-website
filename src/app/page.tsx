import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { Timeline } from "@/components/Timeline";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ServicesShowcase />
      <Timeline />
    </>
  );
}
