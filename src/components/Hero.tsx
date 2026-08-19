import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, ArrowRight, ChevronDown } from 'lucide-react';
import { useRef } from 'react';
import { Button } from './tf-ui/Button';
import heroImg from '../assets/hero-team.png';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Light parallax: image drifts down slightly, content fades up
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const yContent = useTransform(scrollYProgress, [0, 0.6], ['0%', '-30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section id="inicio" ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* Background image with parallax */}
      <motion.div style={{ y: yImg, scale: scaleImg }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Equipe Tapajós Fight treinando"
          className="h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-ink/65" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      {/* Content */}
      <motion.div
        style={{ y: yContent, opacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-3 font-body text-xs font-semibold uppercase tracking-[0.35em] text-gold"
        >
          <span className="h-px w-10 bg-gold/70" />
          Academia de Jiu-Jitsu · Santarém
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl text-balance text-4xl font-display uppercase leading-[0.98] tracking-mega text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-6xl lg:text-7xl xl:text-[5.2rem]"
        >
          Treine com quem vive o{' '}
          <span className="text-gold-gradient">Jiu-Jitsu</span> todos os dias.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-7 max-w-xl text-pretty font-body text-base font-light leading-relaxed text-white/85 sm:text-lg"
        >
          Desenvolva disciplina, confiança e técnica em uma academia que forma
          atletas e transforma vidas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Button href="#contato" size="lg" icon={<Calendar className="h-4 w-4" />}>
            Agendar Aula Experimental
          </Button>
          <Button href="#modalidades" variant="outline" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
            Conhecer a Academia
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#modalidades"
        aria-label="Rolar para a seção Modalidades"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
          Role para explorar
        </span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-gold"
          />
        </span>
        <ChevronDown className="h-3 w-3 text-white/40" />
      </motion.a>
    </section>
  );
}
