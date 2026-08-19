// Central content source for the Tapajós Fight landing page.
// Images are real Pexels stock photos (verified reachable).

import gallery3 from '../assets/gallery-3.png';
import gallery4 from '../assets/gallery-4.png';
import gallery5 from '../assets/gallery-5.png';
import gallery6 from '../assets/gallery-6.png';
import gallery7 from '../assets/gallery-7.png';
import modInfantil from '../assets/mod-infantil.jpg';
import modJuvenil from '../assets/mod-juvenil.jpg';
import modAdulto from '../assets/mod-adulto.jpg';
import modFeminino from '../assets/mod-feminino.jpg';
import modNogi from '../assets/mod-nogi.jpg';
import heroImg from '../assets/hero.jpg';
import aboutImg from '../assets/about.jpg';
import aboutAltImg from '../assets/aboutalt.jpg';
import ctaImg from '../assets/cta.jpg';
import modCompeticao from '../assets/mod-competicao.jpg';
import prof1 from '../assets/prof-1.jpg';
import prof2 from '../assets/prof-2.jpg';
import prof3 from '../assets/prof-3.jpg';
import prof4 from '../assets/prof-4.jpg';
import depo1 from '../assets/depo-1.jpg';
import depo3 from '../assets/depo-3.jpg';

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Modalidades', href: '#modalidades' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'App', href: '#app' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];

export const images = {
  hero: heroImg,
  about: aboutImg,
  aboutAlt: aboutAltImg,
  cta: ctaImg,
  gallery: [
    gallery5,
    gallery3,
    gallery4,
    gallery7,
    gallery6,
  ],
};

export type Modality = {
  title: string;
  tag: string;
  desc: string;
  image: string;
};

export const modalities: Modality[] = [
  {
    title: 'Infantil',
    tag: '4 a 12 anos',
    desc: 'Disciplina, respeito e coordenação. A base que transforma crianças dentro e fora do tatame.',
    image: modInfantil,
  },
  {
    title: 'Juvenil',
    tag: '13 a 17 anos',
    desc: 'Transição técnica e mental para adolescentes, com foco em autoconfiança e preparo competitivo.',
    image: modJuvenil,
  },
  {
    title: 'Adulto',
    tag: 'Iniciante ao avançado',
    desc: 'O programa completo de Jiu-Jitsu brasileiro para adultos, do fundamento ao jogo avançado.',
    image: modAdulto,
  },
  {
    title: 'Feminino',
    tag: 'Turma exclusiva',
    desc: 'Ambiente seguro e técnico pensado para mulheres, conduzido por professoras qualificadas.',
    image: modFeminino,
  },
  {
    title: 'No-Gi',
    tag: 'Submission grappling',
    desc: 'Treinos sem quimono, foco em agarramento dinâmico e transições para o MMA e o grappling.',
    image: modNogi,
  },
  {
    title: 'Competição',
    tag: 'Alto rendimento',
    desc: 'Preparação física, tática e mental para atletas que representam a academia nos maiores circuitos.',
    image: modCompeticao,
  },
];

export type Professor = {
  name: string;
  belt: string;
  specialty: string;
  image: string;
};

export const professors: Professor[] = [
  {
    name: 'Rafael Lima',
    belt: 'Faixa Preta 4º Grau',
    specialty: 'Head Coach · Jiu-Jitsu Adulto & Competição',
    image: prof1,
  },
  {
    name: 'Camila Souza',
    belt: 'Faixa Preta 2º Grau',
    specialty: 'Jiu-Jitsu Feminino & No-Gi',
    image: prof2,
  },
  {
    name: 'Diego Martins',
    belt: 'Faixa Marrom',
    specialty: 'Jiu-Jitsu Infantil & Juvenil',
    image: prof3,
  },
  {
    name: 'Bruno Cardoso',
    belt: 'Faixa Preta 1º Grau',
    specialty: 'Fundamentos & Iniciantes',
    image: prof4,
  },
];

export type Differential = {
  title: string;
  desc: string;
  icon: 'discipline' | 'qualified' | 'family' | 'competition' | 'beginner' | 'structure';
};

export const differentials: Differential[] = [
  {
    title: 'Disciplina',
    desc: 'Estrutura de treino que forja caráter, constância e respeito em cada etapa da evolução.',
    icon: 'discipline',
  },
  {
    title: 'Professores Qualificados',
    desc: 'Faixas pretas formados pela CBJJ, com experiência nacional e internacional de competição.',
    icon: 'qualified',
  },
  {
    title: 'Ambiente Familiar',
    desc: 'Uma academia onde iniciantes e atletas convivem com respeito e acolhimento de verdade.',
    icon: 'family',
  },
  {
    title: 'Treinos para Competição',
    desc: 'Preparação de alto nível para quem quer representar a equipe nos maiores circuitos do país.',
    icon: 'competition',
  },
  {
    title: 'Treinos para Iniciantes',
    desc: 'Programa de fundamentos que recebe o zero km com segurança, ritmo e progressão real.',
    icon: 'beginner',
  },
  {
    title: 'Estrutura Completa',
    desc: 'Tatame de competição, área de No-Gi, vestiários e estrutura pensada para alto rendimento.',
    icon: 'structure',
  },
];

export type Schedule = {
  day: string;
  rows: { time: string; modality: string }[];
};

export const schedules: Schedule[] = [
  {
    day: 'Segunda',
    rows: [
      { time: '06:00 – 07:30', modality: 'Adulto · Manhã' },
      { time: '17:00 – 18:00', modality: 'Infantil' },
      { time: '18:00 – 19:30', modality: 'Adulto · Fundamentos' },
      { time: '20:00 – 21:30', modality: 'No-Gi' },
    ],
  },
  {
    day: 'Terça',
    rows: [
      { time: '06:00 – 07:30', modality: 'Adulto · Manhã' },
      { time: '17:00 – 18:00', modality: 'Juvenil' },
      { time: '18:00 – 19:30', modality: 'Feminino' },
      { time: '20:00 – 21:30', modality: 'Competição' },
    ],
  },
  {
    day: 'Quarta',
    rows: [
      { time: '06:00 – 07:30', modality: 'Adulto · Manhã' },
      { time: '17:00 – 18:00', modality: 'Infantil' },
      { time: '18:00 – 19:30', modality: 'Adulto · Avançado' },
      { time: '20:00 – 21:30', modality: 'No-Gi' },
    ],
  },
  {
    day: 'Quinta',
    rows: [
      { time: '06:00 – 07:30', modality: 'Adulto · Manhã' },
      { time: '17:00 – 18:00', modality: 'Juvenil' },
      { time: '18:00 – 19:30', modality: 'Feminino' },
      { time: '20:00 – 21:30', modality: 'Competição' },
    ],
  },
  {
    day: 'Sexta',
    rows: [
      { time: '06:00 – 07:30', modality: 'Adulto · Manhã' },
      { time: '17:00 – 18:00', modality: 'Infantil' },
      { time: '18:00 – 19:30', modality: 'Adulto · Fundamentos' },
      { time: '20:00 – 21:30', modality: 'Open Mat' },
    ],
  },
  {
    day: 'Sábado',
    rows: [
      { time: '09:00 – 10:30', modality: 'Open Mat Geral' },
      { time: '10:30 – 12:00', modality: 'Competição · Treino Livre' },
    ],
  },
];

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Mariana Ribeiro',
    role: 'Aluna · Faixa Azul',
    text: 'Cheguei na Tapajós Fight sem nenhuma experiência e encontrei um ambiente acolhedor e sério. Em um ano evolui mais do que imaginei, dentro e fora do tatame.',
    image: depo1,
  },
  {
    name: 'Carlos Eduardo',
    role: 'Aluno · Faixa Marrom',
    text: 'A qualidade técnica dos professores é absurda. Cada aula tem propósito. Aqui não é só treinar, é construir uma evolução de verdade.',
    image: prof1,
  },
  {
    name: 'Patrícia Mendes',
    role: 'Mãe de aluno infantil',
    text: 'Meu filho mudou depois que começou aqui. Mais foco, mais respeito, mais disciplina. A Turma infantil é um diferencial que vale cada minuto.',
    image: depo3,
  },
  {
    name: 'João Vitor',
    role: 'Atleta · Competição',
    text: 'O time de competição me levou ao pódio estadual. Estrutura, preparo físico e mental de sobra. Referência na região sem dúvida nenhuma.',
    image: prof3,
  },
  {
    name: 'Fernanda Lopes',
    role: 'Aluna · Faixa Branca',
    text: 'A turma feminina mudou minha relação com esporte. Me sinto segura, desafiada e motivada todos os dias. Recomendo de olhos fechados.',
    image: prof2,
  },
];

export const contact = {
  address: 'Av. Mendonça Furtado, 1200 — Aldeota, Santarém — PA',
  cep: '68005-000',
  whatsapp: '(93) 99138-3915',
  whatsappNumber: '5593991383915',
  whatsappHref:
    'https://wa.me/5593991383915?text=' +
    encodeURIComponent('Olá! Vim pelo site da Tapajós Fight e quero saber mais sobre as aulas.'),
  instagram: '@tapajosfight',
  instagramHref: 'https://instagram.com/tapajosfight',
  hoursWeek: 'Seg a Sex · 06h às 22h',
  hoursSat: 'Sábado · 08h às 12h',
  mapsEmbed:
    'https://www.google.com/maps?q=Tapaj%C3%B3s+Fight,-2.4281067,-54.7247967&output=embed',
};

/** Monta um link do WhatsApp com mensagem personalizada. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
