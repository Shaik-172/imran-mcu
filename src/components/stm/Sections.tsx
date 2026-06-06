import { motion } from "framer-motion";
import { Section, GlassCard } from "./Section";
import {
  Cpu, MemoryStick, Zap, Radio, Activity, Timer, ShieldCheck, Image as ImageIcon,
  Brain, Factory, Bot, Car, Stethoscope, Wifi, Cog, Wrench, Sparkles,
} from "lucide-react";
import boardAsset from "@/assets/stm32-board.png";

/* ---------------- INTRO ---------------- */
export function Intro() {
  return (
    <Section id="intro" eyebrow="01 — Introduction" title="Meet STM32H753ZI"
      subtitle="The STM32H753ZI is STMicroelectronics' flagship high-performance microcontroller, built around a 480 MHz ARM Cortex-M7 core with double-precision FPU and L1 cache. It bridges the gap between microcontrollers and microprocessors — delivering real-time determinism with workstation-class throughput.">
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { t: "Engineered for speed", d: "Cortex-M7 with dual-issue superscalar pipeline, branch prediction, and 16 KB L1 instruction + data caches." },
          { t: "Memory you can trust", d: "2 MB Flash with ECC, 1 MB SRAM split across multiple AXI/AHB domains for parallel access." },
          { t: "Built for the edge", d: "Hardware acceleration for crypto, graphics, and DSP makes it ideal for TinyML inference at the sensor." },
        ].map((c) => (
          <GlassCard key={c.t}>
            <Sparkles className="w-6 h-6 text-accent mb-4" />
            <h3 className="text-xl font-semibold mb-2">{c.t}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{c.d}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- ARCHITECTURE ---------------- */
export function Architecture() {
  const blocks = [
    { name: "Cortex-M7 Core", d: "Superscalar 6-stage pipeline running at 480 MHz with branch prediction." },
    { name: "FPU", d: "Double-precision IEEE-754 floating-point unit for high-precision math." },
    { name: "DSP Engine", d: "SIMD instructions for filters, transforms, and AI inference kernels." },
    { name: "L1 Cache", d: "16 KB I-cache + 16 KB D-cache for predictable throughput." },
    { name: "MPU", d: "8-region memory protection unit for OS isolation and safety-critical code." },
    { name: "AXI Bus Matrix", d: "Multi-layer interconnect enabling concurrent transfers across masters." },
  ];
  return (
    <Section id="architecture" eyebrow="02 — Architecture" title="Inside the Cortex-M7"
      subtitle="A multi-layer AXI bus matrix lets the CPU, DMA controllers, and peripherals operate in parallel without contention.">
      <div className="relative grid md:grid-cols-3 gap-6">
        {blocks.map((b, i) => (
          <GlassCard key={b.name}>
            <div className="flex items-center justify-between mb-4">
              <div className="font-mono text-xs text-accent">0{i+1}</div>
              <Cpu className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">{b.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.d}</p>
            <div className="mt-4 h-px relative overflow-hidden">
              <div className="absolute inset-0 animate-data-flow"
                style={{ background: "var(--gradient-glow)" }} />
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- MEMORY ---------------- */
export function Memory() {
  const mem = [
    { name: "Flash", size: "2 MB", color: "oklch(0.72 0.22 230)", d: "Dual-bank with ECC, supports XIP and read-while-write." },
    { name: "ITCM", size: "64 KB", color: "oklch(0.85 0.18 200)", d: "Zero-wait instruction-coupled memory for time-critical code." },
    { name: "DTCM", size: "128 KB", color: "oklch(0.75 0.2 210)", d: "Zero-wait data tightly-coupled memory for deterministic access." },
    { name: "SRAM", size: "864 KB", color: "oklch(0.65 0.2 250)", d: "Split across AXI, AHB, and SRD domains for parallel DMA." },
    { name: "Backup SRAM", size: "4 KB", color: "oklch(0.8 0.15 190)", d: "Battery-backed retention through VBAT during power-off." },
  ];
  return (
    <Section id="memory" eyebrow="03 — Memory" title="A memory system without compromises"
      subtitle="Heterogeneous memory domains keep the CPU fed at 480 MHz while DMA controllers move data in parallel.">
      <div className="grid md:grid-cols-5 gap-4">
        {mem.map((m) => (
          <GlassCard key={m.name} className="text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-40"
              style={{ background: m.color }} />
            <div className="relative">
              <MemoryStick className="w-7 h-7 mx-auto text-accent mb-3" />
              <div className="text-3xl font-bold font-mono" style={{ color: m.color }}>{m.size}</div>
              <div className="text-sm font-semibold mt-1">{m.name}</div>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{m.d}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- POWER & CLOCK ---------------- */
export function PowerClock() {
  return (
    <Section id="power" eyebrow="04 — Power & Clock" title="480 MHz, smartly delivered"
      subtitle="Independent voltage and clock domains let designers trade off performance and power on the fly.">
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard>
          <Zap className="w-6 h-6 text-accent mb-3" />
          <h3 className="text-xl font-semibold mb-3">Clock System</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><span className="text-foreground font-mono">HSE/HSI</span> — 4–48 MHz external crystal or 64 MHz internal RC</li>
            <li><span className="text-foreground font-mono">3× PLLs</span> — independent multipliers for CPU, peripherals, audio</li>
            <li><span className="text-foreground font-mono">480 MHz</span> — max CPU frequency in VOS0 mode</li>
            <li><span className="text-foreground font-mono">LSE/LSI</span> — 32.768 kHz RTC and watchdog clocks</li>
          </ul>
          {/* Waveform */}
          <svg viewBox="0 0 400 80" className="mt-5 w-full">
            <motion.path
              d="M0 40 L40 40 L40 10 L80 10 L80 40 L120 40 L120 10 L160 10 L160 40 L200 40 L200 10 L240 10 L240 40 L280 40 L280 10 L320 10 L320 40 L400 40"
              stroke="oklch(0.85 0.18 200)" strokeWidth="2" fill="none"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
              transition={{ duration: 2 }}
            />
          </svg>
        </GlassCard>
        <GlassCard>
          <Activity className="w-6 h-6 text-accent mb-3" />
          <h3 className="text-xl font-semibold mb-3">Power Modes</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["Run", "277 µA/MHz"], ["Sleep", "Halt CPU only"],
              ["Stop", "5 µA, RAM kept"], ["Standby", "2.5 µA, RTC on"],
              ["VBAT", "Backup only"], ["VOS0–3", "Adaptive voltage"],
            ].map(([n, v]) => (
              <div key={n} className="rounded-lg border border-border p-3">
                <div className="font-semibold text-sm">{n}</div>
                <div className="text-xs font-mono text-accent mt-1">{v}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}

/* ---------------- COMMUNICATION ---------------- */
export function Communication() {
  const ifaces = [
    { name: "UART/USART", d: "4× USART + 4× UART up to 12.5 Mbps with hardware flow control." },
    { name: "SPI", d: "6× SPI/I2S full-duplex up to 150 Mbps with quad-SPI memory interface." },
    { name: "I2C", d: "4× I2C with Fast-mode Plus (1 MHz) and SMBus/PMBus support." },
    { name: "CAN FD", d: "2× FD-CAN controllers for automotive and industrial buses." },
    { name: "USB OTG", d: "USB 2.0 high-speed (480 Mbps) and full-speed OTG with PHY." },
    { name: "Ethernet", d: "10/100 Mbps MAC with IEEE 1588 precision time protocol." },
    { name: "SDMMC", d: "2× SDMMC for SD cards and eMMC at up to 50 MHz." },
    { name: "SAI / SPDIF", d: "Serial audio interfaces for high-fidelity codecs." },
  ];
  return (
    <Section id="comms" eyebrow="05 — Communication" title="35+ interfaces, all concurrent"
      subtitle="Independent DMA channels feed every bus controller — connect anything, to anything.">
      <div className="relative">
        {/* Central MCU node */}
        <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10
          w-32 h-32 rounded-full items-center justify-center font-mono text-xs text-primary-foreground glow-border"
          style={{ background: "var(--gradient-glow)" }}>
          STM32H7
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ifaces.map((i) => (
            <GlassCard key={i.name}>
              <Radio className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-semibold">{i.name}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{i.d}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- ANALOG ---------------- */
export function Analog() {
  const items = [
    { name: "ADC", d: "3× 16-bit ADCs at 3.6 Msps with hardware oversampling." },
    { name: "DAC", d: "2× 12-bit DAC channels with sample-and-hold buffers." },
    { name: "OPAMP", d: "2× programmable-gain operational amplifiers." },
    { name: "Comparator", d: "2× ultra-fast analog comparators with hysteresis." },
    { name: "Temp Sensor", d: "On-die temperature monitor for thermal compensation." },
  ];
  return (
    <Section id="analog" eyebrow="06 — Analog" title="Where the physical meets the digital"
      subtitle="From microvolts to gigahertz — analog peripherals capture the real world with precision.">
      {/* Signal flow visual */}
      <div className="glass rounded-2xl p-8 mb-8 relative overflow-hidden">
        <div className="absolute inset-y-1/2 left-0 right-0 h-px">
          <div className="h-full animate-data-flow" style={{ background: "var(--gradient-glow)" }} />
        </div>
        <div className="relative flex items-center justify-between gap-4 text-center text-xs font-mono uppercase tracking-wider">
          {["Sensor", "OPAMP", "ADC", "MCU", "DAC", "Actuator"].map((s) => (
            <div key={s} className="flex-1">
              <div className="w-12 h-12 mx-auto rounded-full glass flex items-center justify-center mb-2 text-accent">●</div>
              {s}
            </div>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-5 gap-4">
        {items.map((i) => (
          <GlassCard key={i.name}>
            <h3 className="font-semibold">{i.name}</h3>
            <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{i.d}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- TIMERS ---------------- */
export function Timers() {
  return (
    <Section id="timers" eyebrow="07 — Timers & Control" title="Precision timing, motor-ready"
      subtitle="22 timers including advanced PWM, high-resolution timers down to 184 ps, and independent watchdogs.">
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard>
          <Timer className="w-6 h-6 text-accent mb-3" />
          <h3 className="text-xl font-semibold mb-2">PWM & Motor Control</h3>
          <p className="text-sm text-muted-foreground">Advanced 16-bit timers with complementary outputs, dead-time insertion, and emergency brake — designed for 3-phase BLDC and PMSM motors.</p>
          <svg viewBox="0 0 400 100" className="w-full mt-4">
            {[0, 25, 50, 75].map((y, idx) => (
              <motion.path
                key={idx}
                d={`M0 ${20+y/2} L40 ${20+y/2} L40 ${10} L120 ${10} L120 ${60} L200 ${60} L200 ${10} L280 ${10} L280 ${60} L400 ${60}`}
                stroke={idx === 0 ? "oklch(0.85 0.18 200)" : "oklch(0.5 0.1 230)"}
                strokeWidth="1.5" fill="none" opacity={idx === 0 ? 1 : 0.3}
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                transition={{ duration: 2, delay: idx * 0.2 }}
              />
            ))}
          </svg>
        </GlassCard>
        <GlassCard>
          <ShieldCheck className="w-6 h-6 text-accent mb-3" />
          <h3 className="text-xl font-semibold mb-2">Watchdogs & HRTIM</h3>
          <p className="text-sm text-muted-foreground">Independent and window watchdogs ensure system liveness. The high-resolution timer (HRTIM) hits 184 ps for switched-mode power conversion and resonant control.</p>
          <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
            <div className="rounded-lg border border-border p-3"><div className="font-mono text-accent">184 ps</div>HRTIM resolution</div>
            <div className="rounded-lg border border-border p-3"><div className="font-mono text-accent">22</div>Total timers</div>
          </div>
        </GlassCard>
      </div>
    </Section>
  );
}

/* ---------------- SECURITY ---------------- */
export function Security() {
  const sec = ["AES-128/256", "SHA-1/2", "HMAC", "True RNG", "Secure Boot", "ROP Protection", "Active Tamper", "PCROP"];
  return (
    <Section id="security" eyebrow="08 — Security" title="Hardware-rooted trust"
      subtitle="Cryptographic accelerators and tamper detection make STM32H753ZI suitable for payment, medical, and industrial security.">
      <div className="relative grid md:grid-cols-4 gap-4">
        {sec.map((s) => (
          <GlassCard key={s} className="text-center">
            <div className="relative inline-block">
              <ShieldCheck className="w-10 h-10 text-accent mx-auto" />
              <div className="absolute inset-0 blur-2xl opacity-50" style={{ background: "var(--gradient-glow)" }} />
            </div>
            <div className="mt-3 font-mono text-sm">{s}</div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- GRAPHICS ---------------- */
export function Graphics() {
  const g = [
    { name: "Chrom-ART (DMA2D)", d: "Hardware 2D graphics accelerator for pixel blending and conversion." },
    { name: "LCD-TFT Controller", d: "Drives up to XGA (1024×768) RGB displays with 2 overlay layers." },
    { name: "JPEG Codec", d: "Hardware JPEG encode/decode up to 8K × 8K resolution." },
    { name: "DCMI", d: "Parallel camera interface for CMOS sensors up to 80 MHz pixel clock." },
  ];
  return (
    <Section id="graphics" eyebrow="09 — Graphics & Multimedia" title="Pixels, accelerated in silicon"
      subtitle="A complete imaging pipeline lives inside the chip — capture, process, display.">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {g.map((x) => (
          <GlassCard key={x.name}>
            <ImageIcon className="w-6 h-6 text-accent mb-3" />
            <h3 className="font-semibold">{x.name}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{x.d}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- TINYML ---------------- */
export function TinyML() {
  const steps = ["Sensor Data", "Preprocessing", "CNN Model", "Inference", "Fault Detection"];
  return (
    <Section id="tinyml" eyebrow="10 — TinyML" title="AI at the edge, in real time"
      subtitle="The Cortex-M7's double-precision FPU, SIMD/DSP instructions, and 1 MB SRAM make STM32H753ZI a flagship platform for embedded machine learning.">
      {/* Neural particle viz */}
      <div className="relative glass rounded-3xl p-8 md:p-12 overflow-hidden mb-10">
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 60 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-accent"
              style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%` }}
              animate={{ opacity: [0, 1, 0], scale: [0, 2, 0] }}
              transition={{ duration: 2 + Math.random()*3, repeat: Infinity, delay: Math.random()*3 }}
            />
          ))}
        </div>
        <div className="relative grid md:grid-cols-5 gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center text-primary-foreground font-bold glow-border"
                style={{ background: "var(--gradient-glow)" }}>{i+1}</div>
              <div className="mt-3 text-sm font-mono uppercase tracking-wider">{s}</div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {[
          { t: "DSP Acceleration", d: "CMSIS-DSP and CMSIS-NN libraries leverage SIMD for 4× speedup on quantized models." },
          { t: "FPU Precision", d: "Double-precision IEEE-754 enables full-precision sensor fusion without quantization error." },
          { t: "Real-Time Inference", d: "Deterministic execution from TCM keeps latency predictable for closed-loop AI control." },
          { t: "CNN Deployment", d: "STM32Cube.AI converts TensorFlow, Keras, and ONNX models into optimized C code." },
          { t: "Edge Autonomy", d: "Run inference locally — no cloud round-trip, no privacy compromise." },
          { t: "Always-On Sensing", d: "Low-power modes wake the CPU only when the model detects an event of interest." },
        ].map((c) => (
          <GlassCard key={c.t}>
            <Brain className="w-6 h-6 text-accent mb-3" />
            <h3 className="font-semibold">{c.t}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{c.d}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- APPLICATIONS ---------------- */
export function Applications() {
  const apps = [
    { name: "Industrial Automation", icon: Factory },
    { name: "Robotics", icon: Bot },
    { name: "Automotive", icon: Car },
    { name: "Medical Devices", icon: Stethoscope },
    { name: "IoT", icon: Wifi },
    { name: "Smart Manufacturing", icon: Cog },
    { name: "Predictive Maintenance", icon: Wrench },
    { name: "Edge AI", icon: Brain },
    { name: "TinyML", icon: Sparkles },
  ];
  return (
    <Section id="apps" eyebrow="11 — Applications" title="Powering tomorrow's products"
      subtitle="From factory floors to surgical theatres, STM32H753ZI runs the systems that matter.">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {apps.map(({ name, icon: Icon }) => (
          <GlassCard key={name} className="group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl glass flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <div className="font-semibold">{name}</div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- SPECS ---------------- */
export function Specs() {
  const groups = [
    { title: "CPU", items: ["ARM Cortex-M7 @ 480 MHz", "Double-precision FPU", "16+16 KB L1 Cache", "MPU, NVIC, FPU"] },
    { title: "Memory", items: ["2 MB Dual-bank Flash", "64 KB ITCM, 128 KB DTCM", "864 KB SRAM", "4 KB Backup SRAM"] },
    { title: "Timers", items: ["22 Total Timers", "Advanced PWM 16-bit", "HRTIM @ 184 ps", "2× Watchdogs, SysTick"] },
    { title: "Communication", items: ["4× USART + 4× UART", "6× SPI/I2S, 4× I2C", "2× CAN FD, 2× SDMMC", "USB OTG HS/FS, Ethernet"] },
    { title: "Analog", items: ["3× 16-bit ADC @ 3.6 Msps", "2× 12-bit DAC", "2× OPAMP, 2× Comparator", "Temp + VBAT sensors"] },
    { title: "Security", items: ["AES-128/256, SHA-1/2", "HMAC, True RNG", "Secure Boot, PCROP", "Active Tamper Detection"] },
    { title: "Graphics", items: ["Chrom-ART DMA2D", "LCD-TFT to 1024×768", "JPEG Codec", "DCMI Camera Interface"] },
    { title: "Power", items: ["1.62–3.6 V supply", "VOS0–VOS3 scaling", "Sub-3 µA Standby", "Battery-backed VBAT"] },
  ];
  return (
    <Section id="specs" eyebrow="12 — Specifications" title="Every spec, at a glance"
      subtitle="A complete reference of what the STM32H753ZI delivers — without the noise of a datasheet.">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {groups.map((g) => (
          <GlassCard key={g.title}>
            <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">{g.title}</div>
            <ul className="space-y-2 text-sm">
              {g.items.map((it) => (
                <li key={it} className="flex gap-2">
                  <span className="text-primary mt-1">▸</span>
                  <span className="text-muted-foreground">{it}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- CONCLUSION ---------------- */
export function Conclusion() {
  return (
    <section className="relative py-40 px-6 overflow-hidden grid-bg">
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="relative max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative w-64 md:w-80 mx-auto mb-12"
        >
          <div className="absolute inset-0 blur-3xl opacity-60" style={{ background: "var(--gradient-glow)" }} />
          <img src={boardAsset} alt="STM32H753ZI board" className="relative animate-float-board" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-tight glow-text"
        >
          Engineered for Performance.<br/>
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-glow)" }}>
            Built for Intelligence.
          </span>
        </motion.h2>
        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          A Complete Study of STM32H753ZI Architecture, Peripherals, Security, and TinyML Capability.
        </p>
        <div className="mt-16 text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground">
          STM32H753ZI · ARM Cortex-M7 · 2026
        </div>
      </div>
    </section>
  );
}
