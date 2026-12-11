'use client';

import { useState } from 'react';
import { clinicContact, clinicPricingWhatsapp, petShopContact, petShopPricingWhatsapp } from '@/features/services/contact';
import { Reveal } from './ui/Reveal';
import { Phone, MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';

function Contato({ standalone = false }: { standalone?: boolean }) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const Heading = standalone ? 'h1' : 'h2';
  const CardHeading = standalone ? 'h2' : 'h3';
  const contactActions = (
    <div id="agendamento" className={`${standalone ? 'mb-12' : 'mt-14'} flex scroll-mt-28 flex-wrap justify-center gap-4`}>
      <a
        id="whatsapp-clinica"
        href={clinicContact.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="inline-flex scroll-mt-28 items-center gap-3 px-6 sm:px-10 py-4 bg-accent-500 hover:bg-accent-600 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-xl shadow-accent-500/25"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        WhatsApp da Clínica
      </a>
      <a
        id="whatsapp-loja"
        href={petShopContact.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="inline-flex scroll-mt-28 items-center gap-3 px-6 sm:px-10 py-4 border border-white/25 text-white hover:bg-white/10 font-semibold rounded-full transition-colors"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        WhatsApp do Pet Shop e Banho e Tosa
      </a>
    </div>
  );

  return (
    <section id="contact" className={`relative overflow-hidden bg-brand-900 text-white ${standalone ? 'pb-32 pt-14 lg:pt-12' : 'below-fold py-32'}`}>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(207,46,120,0.08) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">

        <Reveal width="100%">
          <div className="text-center mb-16">
            {!standalone && (
              <span className="text-accent-400 font-bold tracking-widest uppercase text-xs mb-4 block">
                Localização & Contato
              </span>
            )}
            <Heading className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
              {standalone ? 'Contato e localização' : (
                <>
                  Entre em contato{' '}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-400 to-accent-500">
                    conosco
                  </span>
                </>
              )}
            </Heading>
            <p className="text-white/50 text-lg mt-4 max-w-xl mx-auto">
              Estamos em Morro da Fumaça e prontos para cuidar do seu pet com toda atenção que ele merece.
            </p>
          </div>
        </Reveal>

        {standalone && contactActions}

        <Reveal delay={150} width="100%">
          <div
            className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/40 mb-12 border border-white/6"
            onClick={() => setMapLoaded(true)}
            style={{ cursor: mapLoaded ? 'default' : 'pointer', minHeight: 380 }}
          >
            {mapLoaded ? (
              <>
                <iframe
                  title="Localização PetPoint"
                  src="https://maps.google.com/maps?q=-28.6525571,-49.205784&hl=pt&z=17&output=embed"
                  width="100%"
                  height="380"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full grayscale-30 contrast-[1.05]"
                  style={{ border: 0 }}
                />
                <div className="absolute inset-0 pointer-events-none rounded-3xl ring-1 ring-inset ring-white/10" />
              </>
            ) : (
              <div className="flex items-center justify-center w-full h-95 bg-brand-800/60 rounded-3xl">
                <div className="text-center text-white/70">
                  <MapPin className="w-10 h-10 mx-auto mb-3 text-accent-400" />
                  <p className="font-medium">Clique para ver no mapa</p>
                  <p className="text-sm opacity-60">R. Teresa Mariana de Jesus, 135</p>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <Reveal delay={200} width="100%">
            <div className="relative flex flex-col p-5 rounded-2xl border border-white/8 bg-white/3 overflow-hidden h-full">
              <span className="absolute top-0 left-5 right-5 h-px bg-linear-to-r from-transparent via-accent-500/50 to-transparent" />
              <div className="flex flex-col gap-4">
                <div className="w-9 h-9 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-accent-400" />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.15em] mb-1">Contato</p>
                  <CardHeading className="font-serif text-xl text-white leading-tight">Telefônico</CardHeading>
                </div>
                <div className="flex flex-col gap-3">
                  <a href={clinicContact.tel} className="flex items-center justify-between gap-3 text-white hover:text-accent-300 transition-colors">
                    <span className="flex flex-col gap-0.5">
                      <span className="text-white/60 text-[10px] uppercase tracking-widest">Clínica</span>
                      <span className="font-semibold text-sm tracking-tight">{clinicContact.display}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="w-4 h-4 text-accent-400 shrink-0" />
                  </a>
                  <div className="h-px bg-white/6" />
                  <a href={petShopContact.tel} className="flex items-center justify-between gap-3 text-white hover:text-accent-300 transition-colors">
                    <span className="flex flex-col gap-0.5">
                      <span className="text-white/60 text-[10px] uppercase tracking-widest">Pet Shop / Banho e Tosa</span>
                      <span className="font-semibold text-sm tracking-tight">{petShopContact.display}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="w-4 h-4 text-accent-400 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={300} width="100%">
            <a
              href="https://www.google.com/maps/place/Pet+Point+Animal+%7C+Centro+Veterin%C3%A1rio+e+Petshop/@-28.6525571,-49.205784,17z/data=!4m14!1m7!3m6!1s0x95217b5243722259:0xd062d15b9cbcb65d!2sPet+Point+Animal+%7C+Centro+Veterin%C3%A1rio+e+Petshop!8m2!3d-28.6525571!4d-49.205784!16s%2Fg%2F11cm1jjl3n!3m5!1s0x95217b5243722259:0xd062d15b9cbcb65d!8m2!3d-28.6525571!4d-49.205784!16s%2Fg%2F11cm1jjl3n"
              target="_blank"
              rel="noreferrer"
              className="group relative flex flex-col justify-between p-5 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-accent-500/30 transition-all duration-500 overflow-hidden h-full cursor-pointer"
            >
              <span className="absolute top-0 left-5 right-5 h-px bg-linear-to-r from-transparent via-accent-500/50 to-transparent" />
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent-500/20 transition-all duration-300">
                    <MapPin className="w-4 h-4 text-accent-400" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-accent-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.15em] mb-1">Onde estamos</p>
                  <CardHeading className="font-serif text-xl text-white leading-tight">Endereço</CardHeading>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-white/35 text-[10px] uppercase tracking-widest">Endereço</span>
                    <span className="text-white font-semibold text-sm tracking-tight">R. Teresa Mariana de Jesus, 135</span>
                  </div>
                  <div className="h-px bg-white/6" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-white/35 text-[10px] uppercase tracking-widest">Cidade</span>
                    <span className="text-white font-semibold text-sm tracking-tight">Morro da Fumaça — SC</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-accent-400 group-hover:text-accent-300 transition-colors">
                <span className="text-xs font-bold uppercase tracking-widest">Ver no mapa</span>
                <span className="text-sm group-hover:translate-x-0.5 transition-transform duration-200">→</span>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(207,46,120,0.12) 0%, transparent 70%)' }} />
            </a>
          </Reveal>

          <Reveal delay={400} width="100%">
            <a
              href={clinicContact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group relative flex flex-col justify-between p-5 rounded-2xl border border-white/8 bg-white/3 hover:bg-white/6 hover:border-accent-500/30 transition-all duration-500 overflow-hidden h-full cursor-pointer"
            >
              <span className="absolute top-0 left-5 right-5 h-px bg-linear-to-r from-transparent via-accent-500/50 to-transparent" />
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent-500/20 transition-all duration-300">
                    <Clock className="w-4 h-4 text-accent-400" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-accent-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.15em] mb-1">Horários</p>
                  <CardHeading className="font-serif text-xl text-white leading-tight">Atendimento</CardHeading>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/35 text-[10px] uppercase tracking-widest">Seg — Sex</span>
                    <span className="text-white font-semibold text-sm">7:30h às 18:30h</span>
                  </div>
                  <div className="h-px bg-white/6" />
                  <div className="flex items-center justify-between">
                    <span className="text-white/35 text-[10px] uppercase tracking-widest">Sábado</span>
                    <span className="text-white font-semibold text-sm">7:30h às 12h</span>
                  </div>
                  <div className="h-px bg-white/6" />
                  <div className="flex items-center justify-between">
                    <span className="text-white/35 text-[10px] uppercase tracking-widest">Domingo</span>
                    <span className="text-white/40 font-medium text-base italic">Fechado</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-accent-400 group-hover:text-accent-300 transition-colors">
                <span className="text-xs font-bold uppercase tracking-widest">Agendar consulta</span>
                <span className="text-sm group-hover:translate-x-0.5 transition-transform duration-200">→</span>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(207,46,120,0.12) 0%, transparent 70%)' }} />
            </a>
          </Reveal>

        </div>

        {!standalone && <Reveal delay={500} width="100%">{contactActions}</Reveal>}

        <div className="mt-5 flex flex-wrap justify-center gap-x-6 text-sm font-semibold text-accent-300">
          <a href={clinicPricingWhatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
            Consultar valores da clínica pelo WhatsApp
          </a>
          <a href={petShopPricingWhatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
            Consultar valores do pet shop e banho e tosa pelo WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contato;
