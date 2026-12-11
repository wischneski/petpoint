'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { BookOpen, CirclePlus, MessageCircle, Phone, Scissors, ShoppingBag, Stethoscope } from 'lucide-react';
import { clinicContact, petShopContact } from '@/features/services/contact';

const shortcuts = [
  { href: '/clinica-veterinaria', label: 'Clínica', icon: Stethoscope },
  { href: '/pet-shop', label: 'Pet Shop', icon: ShoppingBag },
  { href: '/banho-e-tosa', label: 'Banho e Tosa', icon: Scissors },
  { href: '/guia', label: 'Guia', icon: BookOpen },
];

const morePages = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre nós' },
  { href: '/contato', label: 'Contato' },
];

const whatsappChannels = [
  { name: 'Clínica Veterinária', contact: clinicContact },
  { name: 'Pet Shop e Banho e Tosa', contact: petShopContact },
];

const tabStyle = 'flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-md px-0.5 text-center text-[0.625rem] font-semibold leading-tight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-600';

export default function SiteQuickActions() {
  const pathname = usePathname();
  const moreMenu = useRef<HTMLDetailsElement>(null);
  const whatsappMenu = useRef<HTMLDetailsElement>(null);
  const inMore = morePages.some(({ href }) => href === pathname);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      for (const menu of [moreMenu.current, whatsappMenu.current]) {
        if (menu?.open && !menu.contains(event.target)) menu.open = false;
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const openMenu = [moreMenu.current, whatsappMenu.current].find((menu) => menu?.open);
      if (!openMenu) return;
      openMenu.open = false;
      openMenu.querySelector('summary')?.focus();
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

      <details
        name="petpoint-atalhos"
        ref={whatsappMenu}
        className="fixed right-[max(0.875rem,env(safe-area-inset-right))] bottom-[calc(var(--mobile-dock-height)+env(safe-area-inset-bottom)+0.875rem)] z-40 lg:right-6 lg:bottom-6"
      >
        <summary
          aria-label="WhatsApp da PetPoint"
          className="grid size-13 cursor-pointer list-none place-items-center rounded-full bg-[#087f47] text-white shadow-lg transition-colors hover:bg-[#066a3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087f47] lg:size-14 [&::-webkit-details-marker]:hidden"
        >
          <span aria-hidden="true" className="relative size-7">
            <MessageCircle className="absolute inset-0 size-7" />
            <Phone className="absolute top-2 left-2 size-3" />
          </span>
        </summary>
        <div className="absolute right-0 bottom-full mb-3 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-brand-100 bg-white text-brand-900 shadow-xl">
          <p className="px-4 pt-3 text-sm font-semibold">Escolha o atendimento</p>
          <ul className="grid gap-1 p-2">
            <li>
              <a href="/contato#chat-atendimento" className="flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold hover:bg-brand-50" onClick={() => { if (whatsappMenu.current) whatsappMenu.current.open = false; }}>
                Preparar mensagem
              </a>
            </li>
            {whatsappChannels.map(({ name, contact }) => (
              <li key={name}>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    if (whatsappMenu.current) whatsappMenu.current.open = false;
                  }}
                  className="flex min-h-11 flex-col justify-center rounded-lg px-2 py-1 text-sm hover:bg-brand-50"
                >
                  <span className="font-semibold">{name}</span>
                  <span className="text-xs text-brand-gray">{contact.display}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </details>
    </>
  );
}
