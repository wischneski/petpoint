import { Stethoscope, Scissors, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { petShopPath } from '@/features/services/contact';

const items = [
  {
    icon: Stethoscope,
    label: 'Clínica Veterinária',
    desc: 'Consultas, vacinas e exames',
    href: '/clinica-veterinaria',
    accent: '#CF2E78',
    bg: 'rgba(207,46,120,0.12)',
  },
  {
    icon: Scissors,
    label: 'Banho e Tosa',
    desc: 'Banho, tosa e bem-estar',
    href: '/banho-e-tosa',
    accent: '#4A6CF7',
    bg: 'rgba(74,108,247,0.12)',
  },
  {
    icon: ShoppingBag,
    label: 'Pet Shop',
    desc: 'Rações, acessórios e mais',
    href: petShopPath,
    accent: '#CF2E78',
    bg: 'rgba(207,46,120,0.12)',
  },
];

export default function ServiceBar() {
  return (
    <nav aria-label="Atalhos de atendimento" className="overflow-hidden rounded-xl border border-white/15 bg-brand-900 shadow-xl shadow-black/15">
      <div className="grid grid-cols-3 gap-px bg-white/10">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              className="group relative flex min-h-20 flex-col items-center gap-2 bg-brand-900 px-2 py-3.5 text-center transition-colors hover:bg-brand-800/70 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-400 sm:flex-row sm:gap-3 sm:px-5 sm:text-left"
            >
              <div
                className="flex size-8 shrink-0 items-center justify-center rounded-lg sm:size-11 sm:rounded-xl"
                style={{ background: item.bg }}
              >
                <Icon
                  aria-hidden="true"
                  className="size-4 sm:size-5"
                  style={{ color: item.accent }}
                />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold leading-tight text-white sm:text-sm">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs leading-tight text-white/65">
                  {item.desc}
                </p>
              </div>

              <ArrowUpRight
                aria-hidden="true"
                  className="absolute right-4 top-4 hidden size-3.5 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 lg:block"
                style={{ color: item.accent }}
              />

              <span
                className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(to right, transparent, ${item.accent}60, transparent)` }}
              />
            </a>
          );
        })}
      </div>

    </nav>
  );
}
