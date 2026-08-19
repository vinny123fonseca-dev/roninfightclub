import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { images } from '../data/site';
import { Reveal } from './tf-ui/Reveal';
import { Button } from './tf-ui/Button';

const stats = [
  { value: '+3000', label: 'Alunos impactados' },
  { value: '+10', label: 'Anos de experiência' },
  { value: 'Infantil ao adulto', label: 'Do fundamento ao avançado' },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section id="sobre" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: image */}
          <Reveal direction="left" className="relative">
            <div className="relative overflow-hidden rounded-card">
              <motion.img
                style={{ y }}
                src={images.about}
                alt="Interior da academia Tapajós Fight com atletas em treinamento"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 z-10 flex flex-col items-center justify-center rounded-box bg-gold-gradient px-6 py-5 text-center text-ink shadow-[0_20px_40px_-15px_rgba(212,160,23,0.5)] sm:-right-6"
            >
              <span className="font-display text-3xl leading-none">+10</span>
              <span className="mt-1 font-body text-[10px] font-semibold uppercase tracking-[0.2em]">
                Anos de tradição
              </span>
            </motion.div>

            {/* Decorative second image strip */}
            <div className="absolute -left-4 -top-6 hidden h-28 w-40 overflow-hidden rounded-box border-4 border-ink shadow-2xl sm:block">
              <img
                src={images.aboutAlt}
                alt="Detalhe de treinamento de Jiu-Jitsu"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          {/* Right: text */}
          <div className="flex flex-col items-start gap-7">
            <Reveal direction="up">
              <span className="inline-flex items-center gap-2.5 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                <span className="h-px w-8 bg-gold/70" />
                Sobre a Tapajós Fight
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.08}>
              <h2 className="text-balance text-3xl font-display uppercase leading-[1.04] tracking-mega text-white sm:text-4xl lg:text-5xl">
                Onde o Jiu-Jitsu vira estilo de vida
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.16}>
              <p className="text-pretty font-body text-base font-light leading-relaxed text-white/70 sm:text-lg">
                Nascida em Santarém, a <span className="text-white">Tapajós Fight</span> é uma
                academia construída sobre três pilares: <span className="text-gold">disciplina</span>,
                técnica e respeito. Em mais de uma década de história, formamos atletas que
                representam a região nos maiores circuitos do país — e, principalmente, pessoas
                mais confiantes e preparadas para a vida.
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.22}>
              <p className="text-pretty font-body text-base font-light leading-relaxed text-white/60">
                Do primeiro dia do iniciante ao pódio do competidor, cada turma carrega a mesma
                essência: treino de verdade, conduzido por quem vive o Jiu-Jitsu diariamente.
              </p>
            </Reveal>

            {/* Stats */}
            <div className="mt-2 grid w-full grid-cols-1 gap-px overflow-hidden rounded-box bg-white/10 sm:grid-cols-3">
              {stats.map((s, i) => (
                <Reveal key={s.label} direction="up" delay={0.28 + i * 0.1}>
                  <div className="h-full bg-ink px-5 py-6 text-center sm:text-left">
                    <div className="font-display text-2xl uppercase leading-none text-gold-gradient sm:text-3xl">
                      {s.value}
                    </div>
                    <div className="mt-2 font-body text-[11px] font-medium uppercase tracking-wider text-white/55">
                      {s.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal direction="up" delay={0.6}>
              <Button href="#modalidades" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>
                Quero Conhecer
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
