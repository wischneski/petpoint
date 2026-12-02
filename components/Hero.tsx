import { ArrowRight, MessageCircle } from 'lucide-react';
import { clinicContact, petShopContact } from '@/features/services/contact';
import ServiceBar from './ServiceBar';
import { VitalityField } from './ui/VitalityField';

export function Hero() {
  return (
    <section id="hero" className="isolate bg-brand-900">
      <div className="relative isolate overflow-hidden">
        <VitalityField />
        <div className="relative z-10 mx-auto flex w-full max-w-[80rem] flex-col justify-center px-5 pb-8 pt-10 text-center sm:px-8 sm:pt-12 lg:min-h-[clamp(33rem,46vw,43rem)] lg:px-10 lg:pb-24 lg:pt-14 lg:text-left">
          <div className="mx-auto w-full max-w-lg lg:mx-0 lg:max-w-[43%] xl:max-w-[46%]">

            <div className="mb-5 flex items-center justify-center gap-3 sm:mb-6 lg:justify-start">
              <span className="hidden h-px w-12 shrink-0 bg-accent-500 lg:block" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent-400">
                AMOR COM PRECISÃO
              </span>
            </div>

            <h1 className="mb-5 font-serif text-[clamp(1.875rem,9vw,2.5rem)] font-medium leading-[1.12] tracking-tight text-white sm:text-[3rem] lg:text-[clamp(2.125rem,3.7vw,3.5rem)]">
              Petshop, Banho e tosa{' '}<br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-gray-400">e Clínica Veterinária</span>{' '}<br />
              <span className="text-gray-300">em</span>{' '}
              <span className="font-serif italic text-accent-500">Morro da Fumaça.</span>
            </h1>

            <p className="hero-sub mx-auto mb-6 max-w-sm text-base font-light leading-relaxed text-gray-300 sm:mb-8 sm:text-lg lg:mx-0">
              Medicina Veterinária avançada e
              Cuidado integrado.
            </p>

            <div className="hero-cta mx-auto flex max-w-xs flex-col items-center gap-2.5 min-[380px]:max-w-none min-[380px]:flex-row min-[380px]:flex-wrap min-[380px]:justify-center lg:mx-0 lg:justify-start">
              <a
                href={clinicContact.whatsapp}
                className="group relative inline-flex min-h-12 w-full max-w-xs items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-accent-600 px-4 py-3 font-semibold text-white shadow-[0_0_20px_rgba(207,46,120,0.5)] transition-all hover:shadow-[0_0_40px_rgba(207,46,120,0.7)] motion-safe:hover:scale-105 min-[380px]:w-auto sm:px-6"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">
                  Agendar Consulta
                  <ArrowRight aria-hidden="true" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a
                href={petShopContact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/35 bg-brand-900/60 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-accent-400 hover:bg-white/10 min-[380px]:w-auto"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                Falar com a loja
              </a>
            </div>
          </div>
        </div>

        <div className="pointer-events-none relative mx-auto aspect-[4/3] w-full overflow-hidden sm:aspect-[7/5] sm:max-w-2xl lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:m-0 lg:aspect-auto lg:w-2/3 lg:max-w-6xl">
          <picture>
            <source media="(max-width: 639px)" srcSet="/images/fachada-hero-1008.webp" />
            <img
              src="/images/fachada-hero.webp"
              srcSet="/images/fachada-hero-1008.webp 1008w, /images/fachada-hero.webp 1911w"
              sizes="(max-width: 1023px) 960px, 100vw"
              alt="Fachada iluminada da Clínica Veterinária e Pet Shop PetPoint em Morro da Fumaça ao anoitecer"
              width={1911}
              height={819}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-right"
            />
          </picture>
          <div className="absolute inset-0 bg-linear-to-b from-brand-900 via-brand-900/55 via-12% to-transparent to-33% lg:hidden" />
          <div className="absolute inset-0 hidden bg-linear-to-t from-brand-900 via-transparent via-25% to-brand-900/10 lg:block" />
          <div className="absolute inset-y-0 left-0 hidden w-[38%] bg-linear-to-r from-brand-900 via-brand-900/70 to-transparent lg:block" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[80rem] px-4 pt-4 pb-6 sm:px-8 lg:-mt-11 lg:px-10 lg:pt-0 lg:pb-8">
        <ServiceBar />
      </div>
    </section>
  );
}
