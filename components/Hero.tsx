import { ArrowRight, MessageCircle } from 'lucide-react';
import { clinicContact, petShopContact } from '@/features/services/contact';
import { VitalityField } from './ui/VitalityField';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[85vh] flex items-start justify-center overflow-hidden bg-brand-900 pt-24 md:pt-28">

      <div className="absolute inset-0 bg-linear-to-t from-brand-900 via-transparent to-brand-900/50 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-linear-to-r from-brand-900/80 via-transparent to-transparent z-0 pointer-events-none" />

      <VitalityField />

      <div className="container mx-auto px-6 relative z-10 pt-8 md:pt-12">
        <div className="max-w-4xl">

          {/* Eyebrow — imediato, sem animação */}
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-accent-500" />
            <span className="text-xs font-bold tracking-[0.3em] text-accent-400 uppercase">
              Morro da Fumaça, SC · +14 anos
            </span>
          </div>

          {/* H1 — imediato e visível: é o elemento LCP */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium text-white leading-[1.05] mb-8 tracking-tight">
            Cuidado completo<br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-gray-400">para o</span><br />
            <span className="text-accent-500 italic font-serif">Seu Melhor Amigo.</span>
          </h1>

          {/* Conteúdo abaixo do H1 — animação CSS (sem JS, sem delay de hidratação) */}
          <p className="hero-sub text-lg md:text-xl text-gray-300 mb-12 max-w-xl leading-relaxed font-light border-l-2 border-brand-600 pl-6">
            Tudo que seu pet precisa em um só lugar — consulta veterinária especializada,
            estética profissional e petshop premium. A referência em Morro da Fumaça/SC.
          </p>

          <div className="hero-cta flex flex-col sm:flex-row gap-6">
            <a
              href={clinicContact.whatsapp}
              className="group relative px-8 py-4 bg-accent-600 rounded-full text-white font-semibold overflow-hidden shadow-[0_0_20px_rgba(207,46,120,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(207,46,120,0.7)]"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center gap-2">
                Agendar Consulta
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            <a
              href={petShopContact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white/90 text-sm underline underline-offset-4 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Loja
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-6 hidden md:flex items-center gap-4 text-white/30">
        <span className="text-xs uppercase tracking-widest -rotate-90">Scroll</span>
        <div className="h-16 w-px bg-linear-to-b from-accent-500 to-transparent" />
      </div>
    </section>
  );
}
