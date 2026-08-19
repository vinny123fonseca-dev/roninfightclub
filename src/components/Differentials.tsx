import { motion } from 'framer-motion';
import {
  Award,
  GraduationCap,
  HeartHandshake,
  Trophy,
  Sparkles,
  Building2,
  type LucideIcon,
} from 'lucide-react';
import { differentials } from '../data/site';
import { SectionHeading } from './tf-ui/SectionHeading';
import { staggerChild, staggerParent } from './tf-ui/Reveal';

const icons: Record<string, LucideIcon> = {
  discipline: Award,
  qualified: GraduationCap,
  family: HeartHandshake,
  competition: Trophy,
  beginner: Sparkles,
  structure: Building2,
};

export function Differentials() {
  return (
    <section className="relative bg-smoke py-24 sm:py-32">
      {/* Top hairline */}
      <div className="shimmer-line absolute inset-x-0 top-0 h-px animate-shimmer" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Por que Tapajós Fight"
          title="Detalhes que fazem"
          highlight="diferença"
          className="mb-16"
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {differentials.map((d) => {
            const Icon = icons[d.icon];
            return (
              <motion.div
                key={d.title}
                variants={staggerChild}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative overflow-hidden rounded-card border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 transition-colors duration-300 hover:border-gold/40"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex flex-col gap-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-box border border-gold/30 bg-gold/10 text-gold transition-all duration-300 group-hover:bg-gold-gradient group-hover:text-ink">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display text-xl uppercase tracking-wide text-white">
                    {d.title}
                  </h3>
                  <p className="font-body text-sm font-light leading-relaxed text-white/60">
                    {d.desc}
                  </p>
                </div>

                <span className="mt-6 block h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
