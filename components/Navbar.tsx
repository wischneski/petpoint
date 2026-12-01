'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavItem } from '@/types';

const navItems: NavItem[] = [
  { label: 'Clínica', href: '/clinica-veterinaria' },
  { label: 'Pet shop', href: '/pet-shop' },
  { label: 'Banho e tosa', href: '/banho-e-tosa' },
  { label: 'Guia do tutor', href: '/guia' },
  { label: 'Sobre nós', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileMenu = useRef<HTMLDetailsElement>(null);

  const closeMobileMenu = () => {
    if (mobileMenu.current) mobileMenu.current.open = false;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const menu = mobileMenu.current;
      if (e.key === 'Escape' && menu?.open) {
        menu.open = false;
        menu.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled
        ? 'bg-white/95 backdrop-blur-md border-gray-100 py-3 shadow-sm'
        : 'bg-transparent border-transparent py-6'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="/" aria-label="PetPoint — Início" className="flex items-center gap-1 group">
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
            <span className={`font-sans font-bold text-2xl md:text-3xl tracking-tight uppercase transition-colors ${isScrolled ? 'text-brand-600' : 'text-white md:text-brand-600 lg:text-white'}`}>
              Point
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                isScrolled ? 'text-brand-gray hover:text-accent-500' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/contato"
            className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-semibold transition-all transform hover:scale-105 active:scale-95 ${isScrolled
              ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-600/20'
              : 'bg-white text-brand-900 hover:bg-brand-50'
              }`}
          >
            Agendar atendimento
          </a>
        </div>

        <details ref={mobileMenu} className="group lg:hidden">
          <summary
            aria-label="Menu de navegação"
            className="list-none cursor-pointer rounded-lg bg-white/95 p-2 text-brand-black shadow-sm [&::-webkit-details-marker]:hidden"
          >
            <Menu aria-hidden="true" className="group-open:hidden" />
            <X aria-hidden="true" className="hidden group-open:block" />
          </summary>
          <div className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-6rem)] flex-col gap-3 overflow-y-auto border-t border-brand-100 bg-white px-6 py-4 shadow-lg">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMobileMenu}
                className="py-1 font-serif text-lg font-medium text-brand-black hover:text-accent-500"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contato"
              onClick={closeMobileMenu}
              className="self-start rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white"
            >
              Agendar atendimento
            </a>
          </div>
        </details>
      </div>
    </nav>
  );
};
