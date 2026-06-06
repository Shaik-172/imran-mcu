import { jsxs, jsx } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useState } from "react";
import { Sparkles, Cpu, MemoryStick, Zap, Activity, Radio, Timer, ShieldCheck, Image, Brain, Factory, Bot, Car, Stethoscope, Wifi, Cog, Wrench } from "lucide-react";
const boardAsset = "/assets/stm32-board-CKhsn5vi.png";
function Hero() {
  return /* @__PURE__ */ jsxs("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden grid-bg", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0", style: { background: "var(--gradient-hero)" } }),
    /* @__PURE__ */ jsx("div", { className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none", children: [400, 600, 800, 1e3].map((s, i) => /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute rounded-full border border-primary/20 animate-pulse-glow",
        style: {
          width: s,
          height: s,
          left: -s / 2,
          top: -s / 2,
          animationDelay: `${i * 0.5}s`
        }
      },
      s
    )) }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: Array.from({ length: 40 }).map((_, i) => /* @__PURE__ */ jsx(
      motion.div,
      {
        className: "absolute w-1 h-1 rounded-full bg-accent",
        style: { left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` },
        animate: { opacity: [0, 1, 0], scale: [0, 1.5, 0] },
        transition: { duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5 }
      },
      i
    )) }),
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center py-24", children: [
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -40 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 1 },
          children: [
            /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-mono tracking-widest text-accent uppercase", children: [
              /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-accent animate-pulse" }),
              "ARM Cortex-M7 · 480 MHz"
            ] }),
            /* @__PURE__ */ jsxs("h1", { className: "font-display text-6xl md:text-8xl font-bold tracking-tight glow-text leading-[0.95]", children: [
              "STM32",
              /* @__PURE__ */ jsx("span", { className: "bg-clip-text text-transparent", style: { backgroundImage: "var(--gradient-glow)" }, children: "H753ZI" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mt-6 text-xl md:text-2xl text-muted-foreground font-light", children: "High-Performance ARM Cortex-M7 Microcontroller" }),
            /* @__PURE__ */ jsx("div", { className: "mt-8 grid grid-cols-3 gap-3 max-w-xl", children: [
              ["480", "MHz"],
              ["2 MB", "Flash"],
              ["1 MB", "RAM"],
              ["168", "GPIO"],
              ["35+", "Interfaces"],
              ["TinyML", "Ready"]
            ].map(([v, l]) => /* @__PURE__ */ jsxs("div", { className: "glass rounded-lg p-3 text-center", children: [
              /* @__PURE__ */ jsx("div", { className: "font-mono text-lg font-bold text-accent", children: v }),
              /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: l })
            ] }, l)) }),
            /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-wrap gap-4", children: [
              /* @__PURE__ */ jsx(
                "a",
                {
                  href: "#architecture",
                  className: "px-8 py-3 rounded-full font-medium text-primary-foreground glow-border transition-transform hover:scale-105",
                  style: { background: "var(--gradient-glow)" },
                  children: "Explore Architecture"
                }
              ),
              /* @__PURE__ */ jsx("a", { href: "#specs", className: "px-8 py-3 rounded-full font-medium glass hover:bg-primary/10 transition", children: "View Full Study" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.8 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 1.4, delay: 0.3 },
          className: "relative perspective-[1500px]",
          style: { perspective: "1500px" },
          children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "absolute inset-0 rounded-3xl blur-3xl opacity-60 animate-pulse-glow",
                style: { background: "var(--gradient-glow)" }
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 animate-spin-slow opacity-30", children: /* @__PURE__ */ jsx("div", { className: "w-full h-full rounded-full border-2 border-dashed border-accent" }) }),
            /* @__PURE__ */ jsx("div", { className: "relative animate-float-board", style: { transformStyle: "preserve-3d" }, children: /* @__PURE__ */ jsx(
              "img",
              {
                src: boardAsset,
                alt: "STM32H753ZI Nucleo-144 development board",
                className: "relative w-full max-w-md mx-auto drop-shadow-[0_30px_60px_oklch(0.72_0.22_230_/_0.5)]"
              }
            ) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground tracking-widest", children: "SCROLL TO EXPLORE ↓" })
  ] });
}
const HOTSPOTS = [
  { id: "stlink", title: "ST-LINK/V3", desc: "On-board debugger and programmer", x: 50, y: 8, side: "left", labelY: 10 },
  { id: "usb", title: "USB Type-C", desc: "Power supply and ST-LINK interface", x: 32, y: 14, side: "left", labelY: 28 },
  { id: "arduino", title: "Arduino Headers", desc: "Sensor and Shield Expansion Interface", x: 22, y: 55, side: "left", labelY: 46 },
  { id: "mb1364b", title: "MB1364B", desc: "Nucleo-144 board revision", x: 40, y: 86, side: "left", labelY: 70 },
  { id: "power", title: "Power Section", desc: "5V & 3.3V regulators with protection", x: 65, y: 12, side: "right", labelY: 10 },
  { id: "mcu", title: "MCU STM32H753ZI", desc: "ARM® Cortex®-M7 · 480 MHz · 2MB Flash · 1MB RAM", x: 52, y: 50, side: "right", labelY: 28 },
  { id: "morpho", title: "Morpho Headers", desc: "Access to all MCU I/Os and peripherals", x: 80, y: 55, side: "right", labelY: 46 },
  { id: "eth", title: "Ethernet (RJ45)", desc: "10/100 Mbps Network Interface", x: 70, y: 88, side: "right", labelY: 70 }
];
function BoardVisualization() {
  const [active, setActive] = useState(null);
  return /* @__PURE__ */ jsx("section", { id: "visualization", className: "relative py-32 px-6", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.8 },
        className: "mb-12 max-w-3xl",
        children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs font-mono uppercase tracking-[0.3em] text-accent mb-4", children: "Interactive Tour" }),
          /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-6xl font-bold tracking-tight glow-text", children: "3D Visualization" }),
          /* @__PURE__ */ jsx("p", { className: "mt-5 text-lg text-muted-foreground", children: "Hover any component on the STM32H753ZI Nucleo-144 board to discover its role." })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "relative aspect-[5/4] w-full glass rounded-3xl overflow-hidden grid-bg", children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute inset-0 opacity-60 pointer-events-none",
          style: { background: "var(--gradient-hero)" }
        }
      ),
      /* @__PURE__ */ jsx(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { duration: 1 },
          className: "absolute inset-0 flex items-center justify-center",
          children: /* @__PURE__ */ jsxs("div", { className: "relative w-[55%] h-[88%]", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: boardAsset,
                alt: "STM32H753ZI Nucleo-144 board interactive map",
                className: "w-full h-full object-contain drop-shadow-[0_30px_60px_oklch(0.72_0.22_230_/_0.4)]"
              }
            ),
            HOTSPOTS.map((h) => /* @__PURE__ */ jsxs(
              "button",
              {
                onMouseEnter: () => setActive(h.id),
                onMouseLeave: () => setActive(null),
                onFocus: () => setActive(h.id),
                onBlur: () => setActive(null),
                className: "absolute -translate-x-1/2 -translate-y-1/2 group",
                style: { left: `${h.x}%`, top: `${h.y}%` },
                "aria-label": h.title,
                children: [
                  /* @__PURE__ */ jsxs("span", { className: "relative flex items-center justify-center", children: [
                    /* @__PURE__ */ jsx("span", { className: "absolute w-8 h-8 rounded-full bg-accent/30 animate-ping" }),
                    /* @__PURE__ */ jsx("span", { className: "absolute w-5 h-5 rounded-full bg-accent/40" }),
                    /* @__PURE__ */ jsx("span", { className: "relative w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_15px_oklch(0.85_0.18_200)]" })
                  ] }),
                  /* @__PURE__ */ jsx(
                    "div",
                    {
                      className: `absolute z-30 ${h.side === "left" ? "right-full mr-3" : "left-full ml-3"} top-1/2 -translate-y-1/2 w-56 pointer-events-none transition-all duration-200 ${active === h.id ? "opacity-100 scale-100" : "opacity-0 scale-95"}`,
                      children: /* @__PURE__ */ jsxs("div", { className: "glass rounded-xl p-3 text-left shadow-[0_0_30px_oklch(0.85_0.18_200_/_0.3)]", children: [
                        /* @__PURE__ */ jsx("div", { className: "text-xs font-mono uppercase tracking-widest text-accent", children: h.title }),
                        /* @__PURE__ */ jsx("div", { className: "mt-1 text-xs text-foreground/90 leading-relaxed", children: h.desc })
                      ] })
                    }
                  )
                ]
              },
              h.id
            ))
          ] })
        }
      ),
      HOTSPOTS.map((h) => {
        const isActive = active === h.id;
        const isLeft = h.side === "left";
        return /* @__PURE__ */ jsx(
          "div",
          {
            className: `hidden md:block absolute w-56 ${isLeft ? "left-4" : "right-4"} pointer-events-none`,
            style: { top: `${h.labelY}%` },
            children: /* @__PURE__ */ jsxs(
              "div",
              {
                className: `glass rounded-lg p-3 transition-all duration-300 ${isActive ? "border-accent/60 shadow-[0_0_30px_oklch(0.85_0.18_200_/_0.4)] scale-105" : ""}`,
                children: [
                  /* @__PURE__ */ jsx("div", { className: "text-xs font-mono uppercase tracking-widest text-accent", children: h.title }),
                  /* @__PURE__ */ jsx("div", { className: "mt-1 text-xs text-muted-foreground leading-snug", children: h.desc })
                ]
              }
            )
          },
          `label-${h.id}`
        );
      }),
      /* @__PURE__ */ jsx("svg", { className: "absolute inset-0 w-full h-full pointer-events-none hidden md:block", preserveAspectRatio: "none", viewBox: "0 0 100 100", children: HOTSPOTS.map((h) => {
        const isLeft = h.side === "left";
        const x1 = isLeft ? 18 : 82;
        const y1 = h.labelY + 4;
        const boardLeft = 22.5;
        const x2 = boardLeft + h.x * 55 / 100;
        const boardTop = 6;
        const y2 = boardTop + h.y * 88 / 100;
        const active1 = active === h.id;
        return /* @__PURE__ */ jsx(
          "line",
          {
            x1,
            y1,
            x2,
            y2,
            stroke: active1 ? "oklch(0.85 0.18 200)" : "oklch(0.72 0.22 230 / 0.4)",
            strokeWidth: active1 ? 0.25 : 0.15,
            strokeDasharray: "0.6 0.6",
            vectorEffect: "non-scaling-stroke"
          },
          `line-${h.id}`
        );
      }) })
    ] })
  ] }) });
}
function Section({ id, eyebrow, title, subtitle, children }) {
  return /* @__PURE__ */ jsx("section", { id, className: "relative py-32 px-6", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.8 },
        className: "mb-16 max-w-3xl",
        children: [
          eyebrow && /* @__PURE__ */ jsx("div", { className: "text-xs font-mono uppercase tracking-[0.3em] text-accent mb-4", children: eyebrow }),
          /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-6xl font-bold tracking-tight glow-text", children: title }),
          subtitle && /* @__PURE__ */ jsx("p", { className: "mt-5 text-lg text-muted-foreground leading-relaxed", children: subtitle })
        ]
      }
    ),
    children
  ] }) });
}
function GlassCard({ children, className = "" }) {
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.6 },
      whileHover: { y: -6 },
      className: `glass rounded-2xl p-6 transition-shadow hover:shadow-[0_0_40px_oklch(0.72_0.22_230_/_0.3)] ${className}`,
      children
    }
  );
}
function Intro() {
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "intro",
      eyebrow: "01 — Introduction",
      title: "Meet STM32H753ZI",
      subtitle: "The STM32H753ZI is STMicroelectronics' flagship high-performance microcontroller, built around a 480 MHz ARM Cortex-M7 core with double-precision FPU and L1 cache. It bridges the gap between microcontrollers and microprocessors — delivering real-time determinism with workstation-class throughput.",
      children: /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-6", children: [
        { t: "Engineered for speed", d: "Cortex-M7 with dual-issue superscalar pipeline, branch prediction, and 16 KB L1 instruction + data caches." },
        { t: "Memory you can trust", d: "2 MB Flash with ECC, 1 MB SRAM split across multiple AXI/AHB domains for parallel access." },
        { t: "Built for the edge", d: "Hardware acceleration for crypto, graphics, and DSP makes it ideal for TinyML inference at the sensor." }
      ].map((c) => /* @__PURE__ */ jsxs(GlassCard, { children: [
        /* @__PURE__ */ jsx(Sparkles, { className: "w-6 h-6 text-accent mb-4" }),
        /* @__PURE__ */ jsx("h3", { className: "text-xl font-semibold mb-2", children: c.t }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: c.d })
      ] }, c.t)) })
    }
  );
}
function Architecture() {
  const blocks = [
    { name: "Cortex-M7 Core", d: "Superscalar 6-stage pipeline running at 480 MHz with branch prediction." },
    { name: "FPU", d: "Double-precision IEEE-754 floating-point unit for high-precision math." },
    { name: "DSP Engine", d: "SIMD instructions for filters, transforms, and AI inference kernels." },
    { name: "L1 Cache", d: "16 KB I-cache + 16 KB D-cache for predictable throughput." },
    { name: "MPU", d: "8-region memory protection unit for OS isolation and safety-critical code." },
    { name: "AXI Bus Matrix", d: "Multi-layer interconnect enabling concurrent transfers across masters." }
  ];
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "architecture",
      eyebrow: "02 — Architecture",
      title: "Inside the Cortex-M7",
      subtitle: "A multi-layer AXI bus matrix lets the CPU, DMA controllers, and peripherals operate in parallel without contention.",
      children: /* @__PURE__ */ jsx("div", { className: "relative grid md:grid-cols-3 gap-6", children: blocks.map((b, i) => /* @__PURE__ */ jsxs(GlassCard, { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "font-mono text-xs text-accent", children: [
            "0",
            i + 1
          ] }),
          /* @__PURE__ */ jsx(Cpu, { className: "w-5 h-5 text-primary" })
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold", children: b.name }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground leading-relaxed", children: b.d }),
        /* @__PURE__ */ jsx("div", { className: "mt-4 h-px relative overflow-hidden", children: /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0 animate-data-flow",
            style: { background: "var(--gradient-glow)" }
          }
        ) })
      ] }, b.name)) })
    }
  );
}
function Memory() {
  const mem = [
    { name: "Flash", size: "2 MB", color: "oklch(0.72 0.22 230)", d: "Dual-bank with ECC, supports XIP and read-while-write." },
    { name: "ITCM", size: "64 KB", color: "oklch(0.85 0.18 200)", d: "Zero-wait instruction-coupled memory for time-critical code." },
    { name: "DTCM", size: "128 KB", color: "oklch(0.75 0.2 210)", d: "Zero-wait data tightly-coupled memory for deterministic access." },
    { name: "SRAM", size: "864 KB", color: "oklch(0.65 0.2 250)", d: "Split across AXI, AHB, and SRD domains for parallel DMA." },
    { name: "Backup SRAM", size: "4 KB", color: "oklch(0.8 0.15 190)", d: "Battery-backed retention through VBAT during power-off." }
  ];
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "memory",
      eyebrow: "03 — Memory",
      title: "A memory system without compromises",
      subtitle: "Heterogeneous memory domains keep the CPU fed at 480 MHz while DMA controllers move data in parallel.",
      children: /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-5 gap-4", children: mem.map((m) => /* @__PURE__ */ jsxs(GlassCard, { className: "text-center relative overflow-hidden", children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-40",
            style: { background: m.color }
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx(MemoryStick, { className: "w-7 h-7 mx-auto text-accent mb-3" }),
          /* @__PURE__ */ jsx("div", { className: "text-3xl font-bold font-mono", style: { color: m.color }, children: m.size }),
          /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold mt-1", children: m.name }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-3 leading-relaxed", children: m.d })
        ] })
      ] }, m.name)) })
    }
  );
}
function PowerClock() {
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "power",
      eyebrow: "04 — Power & Clock",
      title: "480 MHz, smartly delivered",
      subtitle: "Independent voltage and clock domains let designers trade off performance and power on the fly.",
      children: /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxs(GlassCard, { children: [
          /* @__PURE__ */ jsx(Zap, { className: "w-6 h-6 text-accent mb-3" }),
          /* @__PURE__ */ jsx("h3", { className: "text-xl font-semibold mb-3", children: "Clock System" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-foreground font-mono", children: "HSE/HSI" }),
              " — 4–48 MHz external crystal or 64 MHz internal RC"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-foreground font-mono", children: "3× PLLs" }),
              " — independent multipliers for CPU, peripherals, audio"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-foreground font-mono", children: "480 MHz" }),
              " — max CPU frequency in VOS0 mode"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-foreground font-mono", children: "LSE/LSI" }),
              " — 32.768 kHz RTC and watchdog clocks"
            ] })
          ] }),
          /* @__PURE__ */ jsx("svg", { viewBox: "0 0 400 80", className: "mt-5 w-full", children: /* @__PURE__ */ jsx(
            motion.path,
            {
              d: "M0 40 L40 40 L40 10 L80 10 L80 40 L120 40 L120 10 L160 10 L160 40 L200 40 L200 10 L240 10 L240 40 L280 40 L280 10 L320 10 L320 40 L400 40",
              stroke: "oklch(0.85 0.18 200)",
              strokeWidth: "2",
              fill: "none",
              initial: { pathLength: 0 },
              whileInView: { pathLength: 1 },
              viewport: { once: true },
              transition: { duration: 2 }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxs(GlassCard, { children: [
          /* @__PURE__ */ jsx(Activity, { className: "w-6 h-6 text-accent mb-3" }),
          /* @__PURE__ */ jsx("h3", { className: "text-xl font-semibold mb-3", children: "Power Modes" }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-3", children: [
            ["Run", "277 µA/MHz"],
            ["Sleep", "Halt CPU only"],
            ["Stop", "5 µA, RAM kept"],
            ["Standby", "2.5 µA, RTC on"],
            ["VBAT", "Backup only"],
            ["VOS0–3", "Adaptive voltage"]
          ].map(([n, v]) => /* @__PURE__ */ jsxs("div", { className: "rounded-lg border border-border p-3", children: [
            /* @__PURE__ */ jsx("div", { className: "font-semibold text-sm", children: n }),
            /* @__PURE__ */ jsx("div", { className: "text-xs font-mono text-accent mt-1", children: v })
          ] }, n)) })
        ] })
      ] })
    }
  );
}
function Communication() {
  const ifaces = [
    { name: "UART/USART", d: "4× USART + 4× UART up to 12.5 Mbps with hardware flow control." },
    { name: "SPI", d: "6× SPI/I2S full-duplex up to 150 Mbps with quad-SPI memory interface." },
    { name: "I2C", d: "4× I2C with Fast-mode Plus (1 MHz) and SMBus/PMBus support." },
    { name: "CAN FD", d: "2× FD-CAN controllers for automotive and industrial buses." },
    { name: "USB OTG", d: "USB 2.0 high-speed (480 Mbps) and full-speed OTG with PHY." },
    { name: "Ethernet", d: "10/100 Mbps MAC with IEEE 1588 precision time protocol." },
    { name: "SDMMC", d: "2× SDMMC for SD cards and eMMC at up to 50 MHz." },
    { name: "SAI / SPDIF", d: "Serial audio interfaces for high-fidelity codecs." }
  ];
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "comms",
      eyebrow: "05 — Communication",
      title: "35+ interfaces, all concurrent",
      subtitle: "Independent DMA channels feed every bus controller — connect anything, to anything.",
      children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10\n          w-32 h-32 rounded-full items-center justify-center font-mono text-xs text-primary-foreground glow-border",
            style: { background: "var(--gradient-glow)" },
            children: "STM32H7"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-5", children: ifaces.map((i) => /* @__PURE__ */ jsxs(GlassCard, { children: [
          /* @__PURE__ */ jsx(Radio, { className: "w-6 h-6 text-accent mb-3" }),
          /* @__PURE__ */ jsx("h3", { className: "font-semibold", children: i.name }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: i.d })
        ] }, i.name)) })
      ] })
    }
  );
}
function Analog() {
  const items = [
    { name: "ADC", d: "3× 16-bit ADCs at 3.6 Msps with hardware oversampling." },
    { name: "DAC", d: "2× 12-bit DAC channels with sample-and-hold buffers." },
    { name: "OPAMP", d: "2× programmable-gain operational amplifiers." },
    { name: "Comparator", d: "2× ultra-fast analog comparators with hysteresis." },
    { name: "Temp Sensor", d: "On-die temperature monitor for thermal compensation." }
  ];
  return /* @__PURE__ */ jsxs(
    Section,
    {
      id: "analog",
      eyebrow: "06 — Analog",
      title: "Where the physical meets the digital",
      subtitle: "From microvolts to gigahertz — analog peripherals capture the real world with precision.",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "glass rounded-2xl p-8 mb-8 relative overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-y-1/2 left-0 right-0 h-px", children: /* @__PURE__ */ jsx("div", { className: "h-full animate-data-flow", style: { background: "var(--gradient-glow)" } }) }),
          /* @__PURE__ */ jsx("div", { className: "relative flex items-center justify-between gap-4 text-center text-xs font-mono uppercase tracking-wider", children: ["Sensor", "OPAMP", "ADC", "MCU", "DAC", "Actuator"].map((s) => /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsx("div", { className: "w-12 h-12 mx-auto rounded-full glass flex items-center justify-center mb-2 text-accent", children: "●" }),
            s
          ] }, s)) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-5 gap-4", children: items.map((i) => /* @__PURE__ */ jsxs(GlassCard, { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-semibold", children: i.name }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-2 leading-relaxed", children: i.d })
        ] }, i.name)) })
      ]
    }
  );
}
function Timers() {
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "timers",
      eyebrow: "07 — Timers & Control",
      title: "Precision timing, motor-ready",
      subtitle: "22 timers including advanced PWM, high-resolution timers down to 184 ps, and independent watchdogs.",
      children: /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxs(GlassCard, { children: [
          /* @__PURE__ */ jsx(Timer, { className: "w-6 h-6 text-accent mb-3" }),
          /* @__PURE__ */ jsx("h3", { className: "text-xl font-semibold mb-2", children: "PWM & Motor Control" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Advanced 16-bit timers with complementary outputs, dead-time insertion, and emergency brake — designed for 3-phase BLDC and PMSM motors." }),
          /* @__PURE__ */ jsx("svg", { viewBox: "0 0 400 100", className: "w-full mt-4", children: [0, 25, 50, 75].map((y, idx) => /* @__PURE__ */ jsx(
            motion.path,
            {
              d: `M0 ${20 + y / 2} L40 ${20 + y / 2} L40 ${10} L120 ${10} L120 ${60} L200 ${60} L200 ${10} L280 ${10} L280 ${60} L400 ${60}`,
              stroke: idx === 0 ? "oklch(0.85 0.18 200)" : "oklch(0.5 0.1 230)",
              strokeWidth: "1.5",
              fill: "none",
              opacity: idx === 0 ? 1 : 0.3,
              initial: { pathLength: 0 },
              whileInView: { pathLength: 1 },
              viewport: { once: true },
              transition: { duration: 2, delay: idx * 0.2 }
            },
            idx
          )) })
        ] }),
        /* @__PURE__ */ jsxs(GlassCard, { children: [
          /* @__PURE__ */ jsx(ShieldCheck, { className: "w-6 h-6 text-accent mb-3" }),
          /* @__PURE__ */ jsx("h3", { className: "text-xl font-semibold mb-2", children: "Watchdogs & HRTIM" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Independent and window watchdogs ensure system liveness. The high-resolution timer (HRTIM) hits 184 ps for switched-mode power conversion and resonant control." }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3 mt-4 text-xs", children: [
            /* @__PURE__ */ jsxs("div", { className: "rounded-lg border border-border p-3", children: [
              /* @__PURE__ */ jsx("div", { className: "font-mono text-accent", children: "184 ps" }),
              "HRTIM resolution"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "rounded-lg border border-border p-3", children: [
              /* @__PURE__ */ jsx("div", { className: "font-mono text-accent", children: "22" }),
              "Total timers"
            ] })
          ] })
        ] })
      ] })
    }
  );
}
function Security() {
  const sec = ["AES-128/256", "SHA-1/2", "HMAC", "True RNG", "Secure Boot", "ROP Protection", "Active Tamper", "PCROP"];
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "security",
      eyebrow: "08 — Security",
      title: "Hardware-rooted trust",
      subtitle: "Cryptographic accelerators and tamper detection make STM32H753ZI suitable for payment, medical, and industrial security.",
      children: /* @__PURE__ */ jsx("div", { className: "relative grid md:grid-cols-4 gap-4", children: sec.map((s) => /* @__PURE__ */ jsxs(GlassCard, { className: "text-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative inline-block", children: [
          /* @__PURE__ */ jsx(ShieldCheck, { className: "w-10 h-10 text-accent mx-auto" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 blur-2xl opacity-50", style: { background: "var(--gradient-glow)" } })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-3 font-mono text-sm", children: s })
      ] }, s)) })
    }
  );
}
function Graphics() {
  const g = [
    { name: "Chrom-ART (DMA2D)", d: "Hardware 2D graphics accelerator for pixel blending and conversion." },
    { name: "LCD-TFT Controller", d: "Drives up to XGA (1024×768) RGB displays with 2 overlay layers." },
    { name: "JPEG Codec", d: "Hardware JPEG encode/decode up to 8K × 8K resolution." },
    { name: "DCMI", d: "Parallel camera interface for CMOS sensors up to 80 MHz pixel clock." }
  ];
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "graphics",
      eyebrow: "09 — Graphics & Multimedia",
      title: "Pixels, accelerated in silicon",
      subtitle: "A complete imaging pipeline lives inside the chip — capture, process, display.",
      children: /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-5", children: g.map((x) => /* @__PURE__ */ jsxs(GlassCard, { children: [
        /* @__PURE__ */ jsx(Image, { className: "w-6 h-6 text-accent mb-3" }),
        /* @__PURE__ */ jsx("h3", { className: "font-semibold", children: x.name }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: x.d })
      ] }, x.name)) })
    }
  );
}
function TinyML() {
  const steps = ["Sensor Data", "Preprocessing", "CNN Model", "Inference", "Fault Detection"];
  return /* @__PURE__ */ jsxs(
    Section,
    {
      id: "tinyml",
      eyebrow: "10 — TinyML",
      title: "AI at the edge, in real time",
      subtitle: "The Cortex-M7's double-precision FPU, SIMD/DSP instructions, and 1 MB SRAM make STM32H753ZI a flagship platform for embedded machine learning.",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "relative glass rounded-3xl p-8 md:p-12 overflow-hidden mb-10", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 pointer-events-none", children: Array.from({ length: 60 }).map((_, i) => /* @__PURE__ */ jsx(
            motion.div,
            {
              className: "absolute w-1 h-1 rounded-full bg-accent",
              style: { left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` },
              animate: { opacity: [0, 1, 0], scale: [0, 2, 0] },
              transition: { duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }
            },
            i
          )) }),
          /* @__PURE__ */ jsx("div", { className: "relative grid md:grid-cols-5 gap-4", children: steps.map((s, i) => /* @__PURE__ */ jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.15 },
              className: "text-center",
              children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "w-16 h-16 mx-auto rounded-full flex items-center justify-center text-primary-foreground font-bold glow-border",
                    style: { background: "var(--gradient-glow)" },
                    children: i + 1
                  }
                ),
                /* @__PURE__ */ jsx("div", { className: "mt-3 text-sm font-mono uppercase tracking-wider", children: s })
              ]
            },
            s
          )) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-5", children: [
          { t: "DSP Acceleration", d: "CMSIS-DSP and CMSIS-NN libraries leverage SIMD for 4× speedup on quantized models." },
          { t: "FPU Precision", d: "Double-precision IEEE-754 enables full-precision sensor fusion without quantization error." },
          { t: "Real-Time Inference", d: "Deterministic execution from TCM keeps latency predictable for closed-loop AI control." },
          { t: "CNN Deployment", d: "STM32Cube.AI converts TensorFlow, Keras, and ONNX models into optimized C code." },
          { t: "Edge Autonomy", d: "Run inference locally — no cloud round-trip, no privacy compromise." },
          { t: "Always-On Sensing", d: "Low-power modes wake the CPU only when the model detects an event of interest." }
        ].map((c) => /* @__PURE__ */ jsxs(GlassCard, { children: [
          /* @__PURE__ */ jsx(Brain, { className: "w-6 h-6 text-accent mb-3" }),
          /* @__PURE__ */ jsx("h3", { className: "font-semibold", children: c.t }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: c.d })
        ] }, c.t)) })
      ]
    }
  );
}
function Applications() {
  const apps = [
    { name: "Industrial Automation", icon: Factory },
    { name: "Robotics", icon: Bot },
    { name: "Automotive", icon: Car },
    { name: "Medical Devices", icon: Stethoscope },
    { name: "IoT", icon: Wifi },
    { name: "Smart Manufacturing", icon: Cog },
    { name: "Predictive Maintenance", icon: Wrench },
    { name: "Edge AI", icon: Brain },
    { name: "TinyML", icon: Sparkles }
  ];
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "apps",
      eyebrow: "11 — Applications",
      title: "Powering tomorrow's products",
      subtitle: "From factory floors to surgical theatres, STM32H753ZI runs the systems that matter.",
      children: /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 md:grid-cols-3 gap-5", children: apps.map(({ name, icon: Icon }) => /* @__PURE__ */ jsx(GlassCard, { className: "group", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-xl glass flex items-center justify-center group-hover:scale-110 transition-transform", children: /* @__PURE__ */ jsx(Icon, { className: "w-6 h-6 text-accent" }) }),
        /* @__PURE__ */ jsx("div", { className: "font-semibold", children: name })
      ] }) }, name)) })
    }
  );
}
function Specs() {
  const groups = [
    { title: "CPU", items: ["ARM Cortex-M7 @ 480 MHz", "Double-precision FPU", "16+16 KB L1 Cache", "MPU, NVIC, FPU"] },
    { title: "Memory", items: ["2 MB Dual-bank Flash", "64 KB ITCM, 128 KB DTCM", "864 KB SRAM", "4 KB Backup SRAM"] },
    { title: "Timers", items: ["22 Total Timers", "Advanced PWM 16-bit", "HRTIM @ 184 ps", "2× Watchdogs, SysTick"] },
    { title: "Communication", items: ["4× USART + 4× UART", "6× SPI/I2S, 4× I2C", "2× CAN FD, 2× SDMMC", "USB OTG HS/FS, Ethernet"] },
    { title: "Analog", items: ["3× 16-bit ADC @ 3.6 Msps", "2× 12-bit DAC", "2× OPAMP, 2× Comparator", "Temp + VBAT sensors"] },
    { title: "Security", items: ["AES-128/256, SHA-1/2", "HMAC, True RNG", "Secure Boot, PCROP", "Active Tamper Detection"] },
    { title: "Graphics", items: ["Chrom-ART DMA2D", "LCD-TFT to 1024×768", "JPEG Codec", "DCMI Camera Interface"] },
    { title: "Power", items: ["1.62–3.6 V supply", "VOS0–VOS3 scaling", "Sub-3 µA Standby", "Battery-backed VBAT"] }
  ];
  return /* @__PURE__ */ jsx(
    Section,
    {
      id: "specs",
      eyebrow: "12 — Specifications",
      title: "Every spec, at a glance",
      subtitle: "A complete reference of what the STM32H753ZI delivers — without the noise of a datasheet.",
      children: /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-5", children: groups.map((g) => /* @__PURE__ */ jsxs(GlassCard, { children: [
        /* @__PURE__ */ jsx("div", { className: "text-xs font-mono uppercase tracking-widest text-accent mb-3", children: g.title }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-2 text-sm", children: g.items.map((it) => /* @__PURE__ */ jsxs("li", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-primary mt-1", children: "▸" }),
          /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: it })
        ] }, it)) })
      ] }, g.title)) })
    }
  );
}
function Conclusion() {
  return /* @__PURE__ */ jsxs("section", { className: "relative py-40 px-6 overflow-hidden grid-bg", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0", style: { background: "var(--gradient-hero)" } }),
    /* @__PURE__ */ jsxs("div", { className: "relative max-w-5xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.8 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { duration: 1.2 },
          className: "relative w-64 md:w-80 mx-auto mb-12",
          children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 blur-3xl opacity-60", style: { background: "var(--gradient-glow)" } }),
            /* @__PURE__ */ jsx("img", { src: boardAsset, alt: "STM32H753ZI board", className: "relative animate-float-board" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        motion.h2,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.8 },
          className: "text-5xl md:text-7xl font-bold tracking-tight glow-text",
          children: [
            "Engineered for Performance.",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("span", { className: "bg-clip-text text-transparent", style: { backgroundImage: "var(--gradient-glow)" }, children: "Built for Intelligence." })
          ]
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto", children: "A Complete Study of STM32H753ZI Architecture, Peripherals, Security, and TinyML Capability." }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground", children: "STM32H753ZI · ARM Cortex-M7 · 2026" })
    ] })
  ] });
}
function Index() {
  return /* @__PURE__ */ jsxs("main", { className: "bg-background text-foreground", children: [
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(Intro, {}),
    /* @__PURE__ */ jsx(BoardVisualization, {}),
    /* @__PURE__ */ jsx(Architecture, {}),
    /* @__PURE__ */ jsx(Memory, {}),
    /* @__PURE__ */ jsx(PowerClock, {}),
    /* @__PURE__ */ jsx(Communication, {}),
    /* @__PURE__ */ jsx(Analog, {}),
    /* @__PURE__ */ jsx(Timers, {}),
    /* @__PURE__ */ jsx(Security, {}),
    /* @__PURE__ */ jsx(Graphics, {}),
    /* @__PURE__ */ jsx(TinyML, {}),
    /* @__PURE__ */ jsx(Applications, {}),
    /* @__PURE__ */ jsx(Specs, {}),
    /* @__PURE__ */ jsx(Conclusion, {})
  ] });
}
export {
  Index as component
};
