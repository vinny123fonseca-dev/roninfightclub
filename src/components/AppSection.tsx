import { Medal, Video, Camera, Shirt, ShoppingBag, UserRound } from 'lucide-react';
import { SectionHeading } from './tf-ui/SectionHeading';
import { Reveal } from './tf-ui/Reveal';

const screenLogin =
  'https://qtbkvshbmqlszncxlcuc.supabase.co/storage/v1/object/public/dsl-uploads/26lTYYb2S7fQVdnHGi2IVc7kT0j2/3aadbd09-c845-42eb-b6e1-954d2c810a78.png';
const screenHome =
  'https://qtbkvshbmqlszncxlcuc.supabase.co/storage/v1/object/public/dsl-uploads/26lTYYb2S7fQVdnHGi2IVc7kT0j2/555b43a5-d545-40bf-8163-c01103a2465b.png';

const features = [
  {
    icon: Medal,
    title: 'Ranking de Dedicação',
    desc: 'Acompanhe sua posição entre os alunos mais dedicados da academia.',
  },
  {
    icon: Video,
    title: 'Videoaulas Exclusivas',
    desc: 'Assista às técnicas e aulas disponibilizadas pelos professores.',
  },
  {
    icon: Camera,
    title: 'Fotos dos Treinos',
    desc: 'Veja e baixe as fotos oficiais de cada treino.',
  },
  {
    icon: Shirt,
    title: 'Frequência Inteligente',
    desc: 'Acompanhe seu histórico de presença registrado pelo professor.',
  },
  {
    icon: ShoppingBag,
    title: 'Loja Oficial',
    desc: 'Compre kimonos, faixas e acessórios da Tapajós Fight.',
  },
  {
    icon: UserRound,
    title: 'Perfil do Atleta',
    desc: 'Visualize sua evolução, faixa, frequência e histórico de treinos.',
  },
];

export function AppSection() {
  return (
    <section id="app" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      {/* Gold ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-gold/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-gold/5 blur-[120px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D4A017 1px, transparent 1px), linear-gradient(to bottom, #D4A017 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        {/* Left: app mockup */}
        <Reveal direction="left" className="relative mx-auto flex h-[600px] w-full max-w-md items-center justify-center">
          {/* Gold halo behind the phones */}
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-gold/15 blur-[100px]" />

          {/* Back phone — login */}
          <div className="absolute left-2 top-14 w-[46%] -rotate-6 rounded-[2rem] border border-white/15 bg-charcoal p-1.5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] sm:left-6">
            <div className="relative overflow-hidden rounded-[1.6rem] bg-ink">
              <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/20" />
              <img
                src={screenLogin}
                alt="Tela de login do aplicativo Tapajós Fight"
                loading="lazy"
                decoding="async"
                className="block w-full"
              />
            </div>
          </div>

          {/* Front phone — dashboard */}
          <div className="absolute right-2 top-0 w-[54%] rotate-3 rounded-[2.2rem] border border-gold/30 bg-charcoal p-1.5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.95),0_0_0_1px_rgba(212,160,23,0.15)] sm:right-4">
            <div className="relative overflow-hidden rounded-[1.8rem] bg-ink">
              <div className="absolute left-1/2 top-2 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/20" />
              <img
                src={screenHome}
                alt="Painel do aluno no aplicativo Tapajós Fight"
                loading="lazy"
                decoding="async"
                className="block w-full"
              />
            </div>
          </div>
        </Reveal>

        {/* Right: content */}
        <div>
          <SectionHeading
            eyebrow="Novo · App TF"
            title="Acompanhe sua"
            highlight="evolução"
            align="left"
            className="mb-8"
          />
          <Reveal direction="up" delay={0.1}>
            <p className="mb-10 max-w-lg font-body text-base font-light leading-relaxed text-white/70 sm:text-lg">
              Baixe o app da Tapajós Fight e tenha acesso completo à sua agenda
              de treinos, presenças, metas e ao acompanhamento da sua evolução
              no tatame.
            </p>
          </Reveal>

          <div className="mb-10 grid gap-3 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={f.title} direction="up" delay={0.15 + i * 0.08}>
                <div className="group flex items-start gap-4 rounded-card border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-gold/40 hover:bg-white/[0.06]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold transition-colors group-hover:bg-gold/25">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-base uppercase tracking-wide text-white">
                      {f.title}
                    </div>
                    <div className="mt-1 font-body text-sm font-light text-white/60">
                      {f.desc}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}