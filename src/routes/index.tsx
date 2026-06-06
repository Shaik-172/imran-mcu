import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/stm/Hero";
import { BoardVisualization } from "@/components/stm/BoardVisualization";
import {
  Intro, Architecture, Memory, PowerClock, Communication,
  Analog, Timers, Security, Graphics, TinyML, Applications, Specs, Conclusion,
} from "@/components/stm/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "STM32H753ZI — Complete MCU Study & Visualization" },
      { name: "description", content: "A premium engineering showcase of the STM32H753ZI: 480 MHz ARM Cortex-M7, architecture, memory, peripherals, security and TinyML capability." },
      { property: "og:title", content: "STM32H753ZI — Complete MCU Study" },
      { property: "og:description", content: "Explore the architecture, peripherals, security and TinyML capability of STMicroelectronics' flagship Cortex-M7 MCU." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <Intro />
      <BoardVisualization />
      <Architecture />
      <Memory />
      <PowerClock />
      <Communication />
      <Analog />
      <Timers />
      <Security />
      <Graphics />
      <TinyML />
      <Applications />
      <Specs />
      <Conclusion />
    </main>
  );
}
