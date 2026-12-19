'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { BookOpen, CirclePlus, Scissors, ShoppingBag, Stethoscope } from 'lucide-react';
import { petShopPath } from '@/features/services/contact';
import AtendimentoChat from './AtendimentoChat';

const shortcuts = [
  { href: '/clinica-veterinaria', label: 'Clínica', icon: Stethoscope },
  { href: petShopPath, label: 'Pet Shop', icon: ShoppingBag },
  { href: '/banho-e-tosa', label: 'Banho e Tosa', icon: Scissors },
  { href: '/guia', label: 'Guia', icon: BookOpen },
];

const morePages = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre nós' },
  { href: '/contato', label: 'Contato' },
];

const tabStyle = 'flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-md px-0.5 text-center text-[0.625rem] font-semibold leading-tight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-600';

export default function SiteQuickActions() {
  const pathname = usePathname();
  const moreMenu = useRef<HTMLDetailsElement>(null);
  const inMore = morePages.some(({ href }) => href === pathname);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      const menu = moreMenu.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      const menu = moreMenu.current;
      if (event.key !== 'Escape' || !menu?.open) return;
      menu.open = false;
      menu.querySelector('summary')?.focus();
    };

    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <>
      <nav
        aria-label="Navegação móvel"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-100 bg-white pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] text-brand-900 shadow-[0_-4px_20px_rgba(15,23,42,0.12)] lg:hidden"
      >
        <div className="mx-auto grid h-[var(--mobile-dock-height)] max-w-lg grid-cols-5">
          {shortcuts.map(({ href, label, icon: Icon }) => {
            const current = pathname === href ? 'page' : pathname?.startsWith(`${href}/`) ? 'location' : undefined;
            return (
              <a
                key={href}
                href={href}
                aria-current={current}
                className={`${tabStyle} ${current ? 'text-accent-700' : 'text-brand-900 hover:bg-brand-50'}`}
              >
                <Icon aria-hidden="true" className="size-5 shrink-0" />
                {label}
              </a>
            );
          })}

          <details name="petpoint-atalhos" ref={moreMenu} className="group">
            <summary className={`${tabStyle} cursor-pointer list-none hover:bg-brand-50 group-open:text-accent-700 [&::-webkit-details-marker]:hidden ${inMore ? 'text-accent-700' : ''}`}>
              <CirclePlus aria-hidden="true" className="size-5 shrink-0" />
              Mais
            </summary>
            <div className="absolute inset-x-3 bottom-[calc(100%+0.5rem)] mx-auto grid max-h-[60dvh] max-w-sm gap-1 overflow-y-auto rounded-xl border border-brand-100 bg-white p-2 shadow-xl">
              {morePages.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold hover:bg-brand-50 aria-[current=page]:bg-brand-50 aria-[current=page]:text-accent-700"
                >
                  {label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </nav>

      <AtendimentoChat />
    </>
  );
}
