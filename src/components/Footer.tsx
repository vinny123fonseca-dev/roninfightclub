import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Instagram,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { contact, modalities, navLinks, whatsappLink } from '../data/site';
import { Logo } from './Logo';
import { Button } from './tf-ui/Button';
import { Reveal } from './tf-ui/Reveal';
import { SectionHeading } from './tf-ui/SectionHeading';

export function Footer() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Validação simples: nome e telefone são obrigatórios para o contato via WhatsApp.
    const name = String(data.get('name') ?? '').trim().slice(0, 100);
    const phone = String(data.get('phone') ?? '').trim().slice(0, 30);
    const email = String(data.get('email') ?? '').trim().slice(0, 255);
    const modality = String(data.get('modality') ?? '').trim().slice(0, 60);
    const message = String(data.get('message') ?? '').trim().slice(0, 1000);
    if (!name || !phone) return;

    const text = [
      `Olá, Tapajós Fight! Quero agendar minha aula experimental.`,
      ``,
      `• Nome: ${name}`,
      `• Telefone: ${phone}`,
      email ? `• E-mail: ${email}` : null,
      modality ? `• Modalidade de interesse: ${modality}` : null,
      message ? `• Mensagem: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');

    setSent(true);
    setTimeout(() => setSent(false), 4000);
    form.reset();
  };

  return (
    <footer id="contato" className="relative bg-smoke">
      {/* Contact + CTA band */}
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="Contato"
          title="Agende sua aula"
          highlight="experimental"
          className="mb-16"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: info + form */}
          <div className="flex flex-col gap-10">
            <Reveal direction="up">
              <p className="max-w-md text-pretty font-body text-base font-light leading-relaxed text-white/65">
                Preencha o formulário ou fale com a gente direto no WhatsApp. Respondemos
                em até 24h e cuidamos de tudo para a sua primeira aula.
              </p>
            </Reveal>

            {/* Contact cards */}
            <Reveal direction="up" delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2">
                <ContactCard icon={<MapPin className="h-5 w-5" />} title="Endereço">
                  <a
                    href="https://maps.app.goo.gl/UtpoM6dxoHKSjHZ26"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold"
                  >
                    {contact.address}
                  </a>
                </ContactCard>
                <ContactCard icon={<Phone className="h-5 w-5" />} title="WhatsApp">
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold"
                  >
                    {contact.whatsapp}
                  </a>
                </ContactCard>
                <ContactCard icon={<Instagram className="h-5 w-5" />} title="Instagram">
                  <a
                    href={contact.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold"
                  >
                    {contact.instagram}
                  </a>
                </ContactCard>
                <ContactCard icon={<Clock className="h-5 w-5" />} title="Funcionamento">
                  {contact.hoursWeek}
                  <br />
                  {contact.hoursSat}
                </ContactCard>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal direction="up" delay={0.2}>
              <form
                onSubmit={onSubmit}
                className="flex flex-col gap-4 rounded-card border border-white/10 bg-ink p-6 sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Nome" name="name" placeholder="Seu nome" required />
                  <Field label="Telefone" name="phone" type="tel" placeholder="(93) 9 9999-9999" required />
                </div>
                <Field label="E-mail" name="email" type="email" placeholder="voce@email.com" required />
                <div className="flex flex-col gap-2">
                  <label htmlFor="modality" className="font-body text-xs font-semibold uppercase tracking-wider text-white/60">
                    Modalidade
                  </label>
                  <select
                    id="modality"
                    name="modality"
                    defaultValue=""
                    className="rounded-btn border border-white/15 bg-smoke px-4 py-3 font-body text-sm text-white transition-colors focus:border-gold focus:outline-none"
                  >
                    <option value="">Ainda não sei</option>
                    {modalities.map((m) => (
                      <option key={m.title} value={m.title}>
                        {m.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="msg" className="font-body text-xs font-semibold uppercase tracking-wider text-white/60">
                    Mensagem
                  </label>
                  <textarea
                    id="msg"
                    name="message"
                    rows={3}
                    placeholder="Qual modalidade te interessa?"
                    className="resize-none rounded-btn border border-white/15 bg-smoke px-4 py-3 font-body text-sm text-white placeholder:text-white/30 transition-colors focus:border-gold focus:outline-none"
                  />
                </div>

                <Button type="submit" size="lg" className="mt-2" icon={<Send className="h-4 w-4" />}>
                  {sent ? 'Enviado com Sucesso' : 'Quero Minha Aula Experimental'}
                </Button>

                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 font-body text-sm text-gold"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Abrimos o WhatsApp com sua mensagem pronta — é só enviar.
                  </motion.div>
                )}
              </form>
            </Reveal>
          </div>

          {/* Right: map */}
          <Reveal direction="left" delay={0.15}>
            <div className="flex h-full min-h-[360px] flex-col overflow-hidden rounded-card border border-white/10">
              <iframe
                title="Mapa — Tapajós Fight"
                src={contact.mapsEmbed}
                className="h-full min-h-[360px] w-full grayscale"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="border-t border-white/10 bg-ink">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col items-center gap-4 lg:items-start">
            <Logo />
            <p className="max-w-xs text-center font-body text-xs font-light leading-relaxed text-white/45 lg:text-left">
              Jiu-Jitsu brasileiro de alto rendimento no coração da Amazônia.
              Disciplina, técnica e tradição em cada faixa.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-xs font-medium uppercase tracking-wider text-white/55 transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <SocialLink href={contact.instagramHref} label="Instagram">
              <Instagram className="h-4 w-4" />
            </SocialLink>
            <SocialLink href={contact.whatsappHref} label="WhatsApp">
              <Phone className="h-4 w-4" />
            </SocialLink>
          </div>
        </div>

        <div className="border-t border-white/5">
          <div className="mx-auto max-w-7xl px-5 py-5 text-center sm:px-8">
            <p className="font-body text-[11px] font-light uppercase tracking-wider text-white/35">
              © {new Date().getFullYear()} Tapajós Fight · Todos os direitos reservados ·
              Feito com disciplina no tatame
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-box border border-white/10 bg-ink p-5 transition-colors duration-300 hover:border-gold/30">
      <div className="mb-3 flex items-center gap-2.5 text-gold">
        {icon}
        <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em]">
          {title}
        </span>
      </div>
      <div className="font-body text-sm font-light leading-relaxed text-white/70">
        {children}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-body text-xs font-semibold uppercase tracking-wider text-white/60">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="rounded-btn border border-white/15 bg-smoke px-4 py-3 font-body text-sm text-white placeholder:text-white/30 transition-colors focus:border-gold focus:outline-none"
      />
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-btn border border-white/15 text-white/70 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink"
    >
      {children}
    </a>
  );
}
