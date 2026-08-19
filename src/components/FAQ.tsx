import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SectionHeading } from './tf-ui/SectionHeading';
import { Reveal } from './tf-ui/Reveal';

type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  {
    q: 'Preciso ter experiência para começar?',
    a: 'Não. As turmas são divididas por nível e os professores acompanham cada aluno iniciante desde o primeiro dia no tatame.',
  },
  {
    q: 'A primeira aula é gratuita?',
    a: 'Sim. Você pode agendar uma aula experimental sem custo para conhecer a estrutura, os professores e a metodologia.',
  },
  {
    q: 'Qual a idade mínima para treinar?',
    a: 'Recebemos alunos a partir dos 4 anos na turma infantil, com turmas separadas para juvenil, adulto, feminino e No-Gi.',
  },
  {
    q: 'Preciso comprar kimono antes de começar?',
    a: 'Não é obrigatório na primeira aula. Depois disso, ajudamos você a escolher o kimono ideal na nossa loja oficial.',
  },
  {
    q: 'Como funciona a graduação de faixa?',
    a: 'A graduação leva em conta frequência, evolução técnica e comportamento no tatame, avaliados periodicamente pelos professores.',
  },
  {
    q: 'Posso treinar em qualquer horário?',
    a: 'Sim, dentro dos horários da sua turma. Fale com a recepção pelo WhatsApp para montar a melhor rotina de treinos.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-smoke py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gold/8 blur-[140px]" />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Dúvidas frequentes"
          title="Tudo o que você precisa"
          highlight="saber"
          align="center"
          className="mb-12"
        />

        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} direction="up" delay={0.05 * i}>
                <div
                  className={`overflow-hidden rounded-card border transition-colors duration-300 ${
                    isOpen ? 'border-gold/40 bg-white/[0.05]' : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-6"
                  >
                    <span className="font-display text-base uppercase tracking-wide text-white sm:text-lg">
                      {item.q}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 font-body text-sm font-light leading-relaxed text-white/70 sm:px-6 sm:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}