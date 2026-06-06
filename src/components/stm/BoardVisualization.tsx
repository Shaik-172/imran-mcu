import { motion } from "framer-motion";
import { useState } from "react";
import boardAsset from "@/assets/stm32-board.png";

type Hotspot = {
  id: string;
  title: string;
  desc: string;
  // position on the board image (percent)
  x: number;
  y: number;
  // side for label placement
  side: "left" | "right";
  // label vertical position (percent of container)
  labelY: number;
};

const HOTSPOTS: Hotspot[] = [
  { id: "stlink",   title: "ST-LINK/V3",        desc: "On-board debugger and programmer",          x: 50,  y: 8,  side: "left",  labelY: 10 },
  { id: "usb",      title: "USB Type-C",        desc: "Power supply and ST-LINK interface",        x: 32,  y: 14, side: "left",  labelY: 28 },
  { id: "arduino",  title: "Arduino Headers",   desc: "Sensor and Shield Expansion Interface",     x: 22,  y: 55, side: "left",  labelY: 46 },
  { id: "mb1364b",  title: "MB1364B",           desc: "Nucleo-144 board revision",                 x: 40,  y: 86, side: "left",  labelY: 70 },
  { id: "power",    title: "Power Section",     desc: "5V & 3.3V regulators with protection",      x: 65,  y: 12, side: "right", labelY: 10 },
  { id: "mcu",      title: "MCU STM32H753ZI",   desc: "ARM® Cortex®-M7 · 480 MHz · 2MB Flash · 1MB RAM", x: 52, y: 50, side: "right", labelY: 28 },
  { id: "morpho",   title: "Morpho Headers",    desc: "Access to all MCU I/Os and peripherals",    x: 80,  y: 55, side: "right", labelY: 46 },
  { id: "eth",      title: "Ethernet (RJ45)",   desc: "10/100 Mbps Network Interface",             x: 70,  y: 88, side: "right", labelY: 70 },
];

export function BoardVisualization() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="visualization" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-3xl"
        >
          <div className="text-xs font-mono uppercase tracking-[0.3em] text-accent mb-4">Interactive Tour</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight glow-text">3D Visualization</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Hover any component on the STM32H753ZI Nucleo-144 board to discover its role.
          </p>
        </motion.div>

        <div className="relative aspect-[5/4] w-full glass rounded-3xl overflow-hidden grid-bg">
          {/* Ambient glow */}
          <div
            className="absolute inset-0 opacity-60 pointer-events-none"
            style={{ background: "var(--gradient-hero)" }}
          />

          {/* Board image (centered) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="relative w-[55%] h-[88%]">
              <img
                src={boardAsset}
                alt="STM32H753ZI Nucleo-144 board interactive map"
                className="w-full h-full object-contain drop-shadow-[0_30px_60px_oklch(0.72_0.22_230_/_0.4)]"
              />

              {/* Hotspots layered on the board image */}
              {HOTSPOTS.map((h) => (
                <button
                  key={h.id}
                  onMouseEnter={() => setActive(h.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(h.id)}
                  onBlur={() => setActive(null)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  aria-label={h.title}
                >
                  <span className="relative flex items-center justify-center">
                    <span className="absolute w-8 h-8 rounded-full bg-accent/30 animate-ping" />
                    <span className="absolute w-5 h-5 rounded-full bg-accent/40" />
                    <span className="relative w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_15px_oklch(0.85_0.18_200)]" />
                  </span>

                  {/* Tooltip */}
                  <div
                    className={`absolute z-30 ${h.side === "left" ? "right-full mr-3" : "left-full ml-3"} top-1/2 -translate-y-1/2 w-56 pointer-events-none transition-all duration-200 ${
                      active === h.id ? "opacity-100 scale-100" : "opacity-0 scale-95"
                    }`}
                  >
                    <div className="glass rounded-xl p-3 text-left shadow-[0_0_30px_oklch(0.85_0.18_200_/_0.3)]">
                      <div className="text-xs font-mono uppercase tracking-widest text-accent">{h.title}</div>
                      <div className="mt-1 text-xs text-foreground/90 leading-relaxed">{h.desc}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Side label connectors (always visible legend) */}
          {HOTSPOTS.map((h) => {
            const isActive = active === h.id;
            const isLeft = h.side === "left";
            return (
              <div
                key={`label-${h.id}`}
                className={`hidden md:block absolute w-56 ${isLeft ? "left-4" : "right-4"} pointer-events-none`}
                style={{ top: `${h.labelY}%` }}
              >
                <div
                  className={`glass rounded-lg p-3 transition-all duration-300 ${
                    isActive ? "border-accent/60 shadow-[0_0_30px_oklch(0.85_0.18_200_/_0.4)] scale-105" : ""
                  }`}
                >
                  <div className="text-xs font-mono uppercase tracking-widest text-accent">{h.title}</div>
                  <div className="mt-1 text-xs text-muted-foreground leading-snug">{h.desc}</div>
                </div>
              </div>
            );
          })}

          {/* SVG connector lines from labels to hotspots */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" preserveAspectRatio="none" viewBox="0 0 100 100">
            {HOTSPOTS.map((h) => {
              const isLeft = h.side === "left";
              // label edge in viewBox %
              const x1 = isLeft ? 18 : 82;
              const y1 = h.labelY + 4;
              // hotspot lives inside the 55%-wide centered board: map local x% to global %
              const boardLeft = 22.5; // (100-55)/2
              const x2 = boardLeft + (h.x * 55) / 100;
              const boardTop = 6;     // (100-88)/2
              const y2 = boardTop + (h.y * 88) / 100;
              const active1 = active === h.id;
              return (
                <line
                  key={`line-${h.id}`}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke={active1 ? "oklch(0.85 0.18 200)" : "oklch(0.72 0.22 230 / 0.4)"}
                  strokeWidth={active1 ? 0.25 : 0.15}
                  strokeDasharray="0.6 0.6"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
