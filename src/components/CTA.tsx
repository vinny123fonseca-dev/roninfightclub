import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Calendar } from 'lucide-react';
import { images } from '../data/site';
import { Button } from './tf-ui/Button';
import { Reveal } from './tf-ui/Reveal';

export function CTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <section ref={ref} className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink">
      <motion.img
        style={{ y }}
        src={images.cta}
        alt="Atleta de Jiu-Jitsu em ação"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/75" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-ink/40" />

      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-2xl">
          <Reveal direction="up">
            <span className="mb-6 inline-flex items-center gap-2.5 font-body text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              <span className="h-px w-10 bg-gold/70" />
              Sua primeira aula é por nossa conta
            </span>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <h2 className="text-balance text-4xl font-display uppercase leading-[1.02] tracking-mega text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-6xl lg:text-7xl">
              Comece sua <span className="text-gold-gradient">evolução</span> hoje.
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.18}>
            <p className="mt-7 max-w-xl text-pretty font-body text-base font-light leading-relaxed text-white/85 sm:text-lg">
              Agende uma aula experimental gratuita e descubra por que a Tapajós Fight
              é referência em Jiu-Jitsu.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.28}>
            <div className="mt-10">
              <Button href="#contato" size="lg" icon={<Calendar className="h-5 w-5" />}>
                Quero Fazer Minha Aula
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
