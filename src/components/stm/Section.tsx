import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, subtitle, children }: {
  id?: string; eyebrow?: string; title: string; subtitle?: string; children: ReactNode;
}) {
  return (
    <section id={id} className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 max-w-3xl"
        >
          {eyebrow && (
            <div className="text-xs font-mono uppercase tracking-[0.3em] text-accent mb-4">{eyebrow}</div>
          )}
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight glow-text">{title}</h2>
          {subtitle && <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{subtitle}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6 }}
      className={`glass rounded-2xl p-6 transition-shadow hover:shadow-[0_0_40px_oklch(0.72_0.22_230_/_0.3)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
