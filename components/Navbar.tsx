import type { NavItem } from '@/types';
import { petShopPath } from '@/features/services/contact';

const navItems: NavItem[] = [
  { label: 'Clínica', href: '/clinica-veterinaria' },
  { label: 'Pet shop', href: petShopPath },
  { label: 'Banho e tosa', href: '/banho-e-tosa' },
  { label: 'Guia do tutor', href: '/guia' },
  { label: 'Sobre nós', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
];

export function Navbar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="sticky top-0 z-50 border-b border-white/10 bg-brand-900"
    >
      <div className="mx-auto flex min-h-[var(--site-header-row-height)] max-w-[100rem] items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] xl:px-12">
        {/* Logo */}
        <a href="/" aria-label="PetPoint — Início" className="group inline-flex min-h-11 items-center gap-1 justify-self-start">
          <div className="relative flex items-center">
            {/* Logo Construction based on image provided */}
            <span className="font-logo-script text-4xl md:text-5xl transition-colors text-accent-500 leading-none">
              Pet
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 md:w-6 md:h-6 mx-1 text-accent-500 shrink-0"
              aria-hidden="true"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
            </svg>
            <span className="font-sans text-2xl font-bold uppercase tracking-tight text-white md:text-3xl">
              Point
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden items-center justify-center gap-5 lg:flex xl:gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="/contato"
          className="hidden min-h-11 items-center justify-self-end whitespace-nowrap rounded-lg border border-white/30 px-4 text-sm font-semibold text-white transition-colors hover:border-accent-400 hover:bg-white/5 lg:inline-flex xl:px-5"
        >
          Agendar atendimento
        </a>

        <a
          href="/contato"
          aria-label="Agendar atendimento"
          className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-white/25 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          <span className="sm:hidden">Agendar</span>
          <span className="hidden sm:inline">Agendar atendimento</span>
        </a>
      </div>
    </nav>
  );
};
