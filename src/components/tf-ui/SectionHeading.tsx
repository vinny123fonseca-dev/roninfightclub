import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignClass} gap-4 ${className}`}>
      <Reveal direction="up">
        <span className="inline-flex items-center gap-2.5 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          <span className="h-px w-8 bg-gold/70" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal direction="up" delay={0.08}>
        <h2 className="text-balance text-3xl font-display uppercase leading-[1.02] tracking-mega text-white sm:text-4xl md:text-5xl lg:text-[3.4rem]">
          {title} {highlight && <span className="text-gold-gradient">{highlight}</span>}
        </h2>
      </Reveal>
    </div>
  );
}
