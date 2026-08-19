import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '../data/site';
import { SectionHeading } from './tf-ui/SectionHeading';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const count = testimonials.length;

  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setIndex((i) => (i + dir + count) % count);
    },
    [count]
  );

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go, index]);

  const t = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-charcoal py-24 sm:py-32">
      {/* Ambient gold glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem treina,"
          highlight="transforma"
          className="mb-16"
        />

        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-card border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-8 text-center sm:p-12"
            >
              <Quote className="mx-auto mb-6 h-10 w-10 text-gold" fill="currentColor" />

              <div className="mb-6 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-gold" fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              <p className="text-balance font-body text-lg font-light leading-relaxed text-white/85 sm:text-xl">
                “{t.text}”
              </p>

              <div className="mt-8 flex items-center justify-center gap-4">
                <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-gold/40">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <div className="font-display text-base uppercase tracking-wide text-white">
                    {t.name}
                  </div>
                  <div className="font-body text-xs font-medium uppercase tracking-wider text-gold/80">
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Dots */}
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Depoimento ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-gold' : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
