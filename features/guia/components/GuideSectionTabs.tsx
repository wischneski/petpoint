/**
 * Navegação entre as categorias do Guia do Tutor.
 *
 * Alterna entre a listagem geral e as categorias de cães e gatos.
 */

import Link from 'next/link';

const sections = [
  { key: 'todos', label: 'Todos os artigos', href: '/guia' },
  { key: 'caes', label: 'Cães', href: '/guia/caes' },
  { key: 'gatos', label: 'Gatos', href: '/guia/gatos' },
] as const;

interface GuideSectionTabsProps {
  active: (typeof sections)[number]['key'];
}

export function GuideSectionTabs({ active }: GuideSectionTabsProps) {
  return (
    <nav aria-label="Categorias do Guia do Tutor" className="bg-white border-b border-brand-100">
      <div className="container mx-auto px-6 flex gap-2 overflow-x-auto py-4">
        {sections.map((section) => (
          <Link
            key={section.key}
            href={section.href}
            aria-current={section.key === active ? 'page' : undefined}
            className={`shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
              section.key === active
                ? 'bg-accent-500 text-white'
                : 'bg-brand-50 text-brand-gray hover:bg-brand-100'
            }`}
          >
            {section.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
