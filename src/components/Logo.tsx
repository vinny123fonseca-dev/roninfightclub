import logo from '../assets/tf-logo.png';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#inicio" className="group flex items-center gap-2.5" aria-label="Tapajós Fight — Início">
      <img
        src={logo}
        alt="Tapajós Fight"
        className="h-10 w-10 rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display uppercase tracking-mega text-white transition-all duration-300 ${
            compact ? 'text-base' : 'text-lg'
          }`}
        >
          Tapajós<span className="text-gold">Fight</span>
        </span>
        <span className="mt-0.5 font-body text-[9px] font-medium uppercase tracking-[0.35em] text-white/45">
          Jiu-Jitsu
        </span>
      </span>
    </a>
  );
}
