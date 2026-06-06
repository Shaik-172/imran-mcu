import { motion } from "framer-motion";
import boardAsset from "@/assets/stm32-board.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Background radial */}
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />

      {/* Neon rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[400, 600, 800, 1000].map((s, i) => (
          <div
            key={s}
            className="absolute rounded-full border border-primary/20 animate-pulse-glow"
            style={{
              width: s, height: s, left: -s/2, top: -s/2,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-accent"
            style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
            transition={{ duration: 3 + Math.random()*4, repeat: Infinity, delay: Math.random()*5 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center py-24">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-mono tracking-widest text-accent uppercase">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            ARM Cortex-M7 · 480 MHz
          </div>
          <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tight glow-text leading-[0.95]">
            STM32<span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-glow)" }}>H753ZI</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-muted-foreground font-light">
            High-Performance ARM Cortex-M7 Microcontroller
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
            {[
              ["480", "MHz"], ["2 MB", "Flash"], ["1 MB", "RAM"],
              ["168", "GPIO"], ["35+", "Interfaces"], ["TinyML", "Ready"],
            ].map(([v, l]) => (
              <div key={l} className="glass rounded-lg p-3 text-center">
                <div className="font-mono text-lg font-bold text-accent">{v}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#architecture" className="px-8 py-3 rounded-full font-medium text-primary-foreground glow-border transition-transform hover:scale-105"
              style={{ background: "var(--gradient-glow)" }}>
              Explore Architecture
            </a>
            <a href="#specs" className="px-8 py-3 rounded-full font-medium glass hover:bg-primary/10 transition">
              View Full Study
            </a>
          </div>
        </motion.div>

        {/* Board visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="relative perspective-[1500px]"
          style={{ perspective: "1500px" }}
        >
          <div className="absolute inset-0 rounded-3xl blur-3xl opacity-60 animate-pulse-glow"
            style={{ background: "var(--gradient-glow)" }} />
          <div className="absolute inset-0 animate-spin-slow opacity-30">
            <div className="w-full h-full rounded-full border-2 border-dashed border-accent" />
          </div>
          <div className="relative animate-float-board" style={{ transformStyle: "preserve-3d" }}>
            <img
              src={boardAsset}
              alt="STM32H753ZI Nucleo-144 development board"
              className="relative w-full max-w-md mx-auto drop-shadow-[0_30px_60px_oklch(0.72_0.22_230_/_0.5)]"
            />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground tracking-widest">
        SCROLL TO EXPLORE ↓
      </div>
    </section>
  );
}
