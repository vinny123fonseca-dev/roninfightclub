import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { professors } from '../data/site';
import { SectionHeading } from './tf-ui/SectionHeading';
import { staggerChild, staggerParent } from './tf-ui/Reveal';

export function Professores() {
  return (
    <section id="professores" className="relative bg-smoke py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Professores"
          title="Conduzido por"
          highlight="faixas pretas"
          className="mb-16"
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {professors.map((p) => (
            <motion.article
              key={p.name}
              variants={staggerChild}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="group relative overflow-hidden rounded-card border border-white/10 bg-ink transition-all duration-500 hover:border-gold/50 hover:shadow-[0_0_0_1px_rgba(212,160,23,0.3),0_25px_50px_-20px_rgba(212,160,23,0.35)]"
            >
              {/* Photo */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={p.image}
                  alt={`Professor ${p.name} — ${p.belt}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                {/* Gold glow ring */}
                <div className="pointer-events-none absolute inset-0 rounded-card ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/40" />
              </div>

              {/* Info */}
              <div className="relative -mt-16 px-6 pb-6 pt-0">
                <span className="mb-2 inline-block rounded-full bg-gold-gradient px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
                  {p.belt}
                </span>
                <h3 className="font-display text-xl uppercase tracking-wide text-white">
                  {p.name}
                </h3>
                <p className="mt-1.5 font-body text-xs font-light leading-relaxed text-white/55">
                  {p.specialty}
                </p>

                <button
                  type="button"
                  className="mt-4 inline-flex items-center gap-1.5 font-body text-[11px] font-semibold uppercase tracking-wider text-gold transition-colors hover:text-white"
                >
                  Saiba mais
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
