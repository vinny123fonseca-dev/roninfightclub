import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar } from 'lucide-react';
import { schedules } from '../data/site';
import { SectionHeading } from './tf-ui/SectionHeading';
import { Button } from './tf-ui/Button';
import { Reveal } from './tf-ui/Reveal';

const days = schedules.map((s) => s.day);

export function Schedule() {
  const [activeDay, setActiveDay] = useState(0);
  const current = schedules[activeDay];

  return (
    <section id="horarios" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Horários"
          title="Sua semana no"
          highlight="tatame"
          className="mb-16"
        />

        {/* Day selector */}
        <Reveal direction="up" className="mb-10">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0">
            {days.map((day, i) => (
              <button
                key={day}
                type="button"
                onClick={() => setActiveDay(i)}
                className={`shrink-0 rounded-btn px-5 py-3 font-body text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeDay === i
                    ? 'bg-gold-gradient text-ink'
                    : 'border border-white/15 text-white/65 hover:border-gold/50 hover:text-white'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Schedule table */}
        <Reveal direction="up" delay={0.1}>
          <div className="overflow-hidden rounded-card border border-white/10">
            {/* Header */}
            <div className="flex items-center gap-3 bg-white/[0.04] px-6 py-4">
              <Calendar className="h-4 w-4 text-gold" />
              <span className="font-display text-lg uppercase tracking-wide text-white">
                {current.day}-feira
              </span>
            </div>

            {/* Rows */}
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {current.rows.map((row, i) => (
                <div
                  key={row.time}
                  className={`flex flex-col gap-1 px-6 py-5 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between ${
                    i !== current.rows.length - 1 ? 'border-b border-white/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-gold/70" />
                    <span className="font-body text-sm font-medium text-white">
                      {row.time}
                    </span>
                  </div>
                  <span className="font-body text-sm font-light uppercase tracking-wider text-white/60">
                    {row.modality}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.2} className="mt-10 text-center">
          <Button href="#contato" variant="outline" size="lg">
            Ver Todos os Horários
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
