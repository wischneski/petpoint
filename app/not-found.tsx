import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Página não encontrada | PetPoint',
  description: 'Encontre os serviços, o Guia do Tutor e os canais de contato da PetPoint.',
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

const recoveryLinks = [
  { href: '/#services', label: 'Ver nossos serviços' },
  { href: '/guia', label: 'Abrir o Guia do Tutor' },
  { href: '/contato', label: 'Falar com a PetPoint' },
];

export default function NotFound() {
  return (
    <main className="grid min-h-[calc(100svh-var(--site-header-row-height)-1px-var(--mobile-dock-height)-env(safe-area-inset-bottom))] place-items-center bg-brand-silver px-5 py-12 sm:px-8 lg:min-h-[calc(100svh-var(--site-header-row-height)-1px)]">
      <div className="w-full max-w-2xl rounded-3xl border border-brand-100 bg-white p-7 shadow-sm sm:p-12">
        <p className="text-sm font-semibold text-brand-700">Erro 404</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-brand-900 sm:text-5xl">
          Página não encontrada
        </h1>
        <p className="mt-4 max-w-md leading-relaxed">
          O endereço pode ter mudado ou a página pode ter sido removida.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700"
        >
          <ArrowLeft aria-hidden="true" size={18} />
          Voltar para o início
        </Link>
        <nav aria-label="Atalhos da PetPoint" className="mt-8 border-t border-brand-100 pt-4">
          <ul>
            {recoveryLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm py-2 font-medium text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700"
                >
                  {label}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
