import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { modalities } from '../data/site';
import { SectionHeading } from './tf-ui/SectionHeading';
import { staggerChild, staggerParent } from './tf-ui/Reveal';

export function Modalities() {
  return (
    <section id="modalidades" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Modalidades"
          title="Do primeiro passo ao"
          highlight="pódio"
          className="mb-16"
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {modalities.map((m) => (
            <motion.article
              key={m.title}
              variants={staggerChild}
              className="group relative h-80 overflow-hidden rounded-card border border-white/10 sm:h-96"
            >
              <img
                src={m.image}
                alt={`Turma de Jiu-Jitsu ${m.title} na Tapajós Fight`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />

              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />
              <div className="absolute inset-0 bg-ink/20 transition-opacity duration-500 group-hover:bg-ink/10" />

              {/* Gold ring on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-card ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/60" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="mb-2 inline-block rounded-full border border-gold/40 bg-ink/60 px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
                  {m.tag}
                </span>
                <h3 className="font-display text-2xl uppercase tracking-wide text-white sm:text-3xl">
                  {m.title}
                </h3>
                <p className="mt-2 max-h-0 overflow-hidden font-body text-sm font-light leading-relaxed text-white/70 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {m.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 font-body text-xs font-semibold uppercase tracking-wider text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Saiba mais
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
