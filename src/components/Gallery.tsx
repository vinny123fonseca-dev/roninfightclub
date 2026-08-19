import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { images } from '../data/site';
import { SectionHeading } from './tf-ui/SectionHeading';
import { staggerChild, staggerParent } from './tf-ui/Reveal';

const photos = images.gallery;

// Asymmetric bento layout for visual rhythm
const spans = [
  'sm:col-span-2 sm:row-span-2',
  '',
  '',
  'sm:col-span-2',
  '',
  'sm:row-span-2',
  '',
  'sm:col-span-2',
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % photos.length)),
    []
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)),
    []
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close, next, prev]);

  return (
    <section id="galeria" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Galeria"
          title="O dia a dia no"
          highlight="tatame"
          className="mb-16"
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:grid-cols-4 sm:auto-rows-[220px]"
        >
          {photos.map((src, i) => (
            <motion.button
              key={src}
              variants={staggerChild}
              type="button"
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-box ${spans[i] ?? ''}`}
              aria-label={`Abrir foto ${i + 1} em tela cheia`}
            >
              <img
                src={src}
                alt={`Foto da academia Tapajós Fight ${i + 1}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/30 transition-opacity duration-300 group-hover:bg-ink/10" />
              <div className="pointer-events-none absolute inset-0 rounded-box ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/50" />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-gold opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Fechar"
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Foto anterior"
              className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-gold hover:text-ink sm:left-8"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.img
              key={active}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              src={photos[active]}
              alt={`Foto da academia Tapajós Fight ${active + 1}`}
              className="max-h-[82vh] max-w-[90vw] rounded-box object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Próxima foto"
              className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-gold hover:text-ink sm:right-8"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-body text-xs font-medium uppercase tracking-[0.3em] text-white/50">
              {active + 1} / {photos.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
