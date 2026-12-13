import type { Metadata } from 'next';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { clinicContact, veterinaryOnCallPath } from '@/features/services/contact';
import { petPointAddress, petPointLocation, siteOrigin } from '@/lib/petpoint-info';
import { serviceImages } from '@/lib/site-images';

const title = 'Plantão Veterinário 24h em Morro da Fumaça (Sobreaviso) | Pet Point Animal';
const description = 'Plantão veterinário 24h em sobreaviso em Morro da Fumaça, SC. Para emergências, acione a PetPoint por telefone ou WhatsApp no (48) 99912-0084.';
const url = `${siteOrigin}${veterinaryOnCallPath}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', locale: 'pt_BR', siteName: 'PetPoint', images: [serviceImages.clinica] },
  twitter: { card: 'summary_large_image', title, description, images: [serviceImages.clinica] },
};

const emergencies = [
  'Suspeita de intoxicação ou envenenamento',
  'Atropelamento, quedas e outros traumas graves',
  'Dificuldade para respirar',
  'Complicações no parto',
  'Convulsões',
  'Sangramento intenso ou persistente',
  'Desmaio ou perda de consciência',
];

export default function VeterinaryOnCallPage() {
  return (
    <main className="bg-brand-silver text-brand-900">
      <header className="bg-brand-900 px-5 pb-7 pt-8 text-white sm:px-8 sm:pb-10 sm:pt-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="max-w-3xl font-serif text-[clamp(2rem,6vw,3.75rem)] leading-tight">
            Plantão veterinário 24h em Morro da Fumaça
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Fora do horário comercial, a PetPoint atende em sobreaviso. Ligue ou mande uma mensagem antes de sair para a clínica.
          </p>
        </div>
      </header>

      <div className="sticky top-[calc(var(--site-header-row-height)+1px)] z-30 border-b border-brand-900/10 bg-white px-5 py-3 shadow-sm sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <a href={clinicContact.tel} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-900 px-3 py-2 text-center text-sm font-bold text-white transition-colors hover:bg-brand-900/90 sm:px-5 sm:text-base">
            <Phone aria-hidden="true" className="size-4 shrink-0" />
            <span>Acionar Plantão Agora: <span className="whitespace-nowrap">{clinicContact.display}</span></span>
          </a>
          <a href={clinicContact.whatsapp} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold underline-offset-4 hover:underline">
            <MessageCircle aria-hidden="true" className="size-4" />
            Acionar pelo WhatsApp
          </a>
        </div>
      </div>

      <div className="mx-auto grid max-w-[68rem] gap-10 px-5 py-9 sm:px-8 sm:py-14 lg:grid-cols-2">
        <section aria-labelledby="sobreaviso">
          <h2 id="sobreaviso" className="font-serif text-3xl">Como funciona o sobreaviso</h2>
          <p className="mt-4 leading-relaxed">
            O plantão funciona fora do horário comercial, inclusive após as 18h30 de segunda a sexta, aos sábados a partir das 12h, aos domingos e nos feriados.
          </p>
          <p className="mt-4 leading-relaxed">
            Primeiro, ligue ou chame pelo WhatsApp. Depois de confirmar o atendimento com você, o veterinário de plantão se desloca imediatamente até a clínica para receber seu pet.
          </p>
        </section>

        <section aria-labelledby="emergencias" className="rounded-2xl border border-brand-900/10 bg-white p-5 sm:p-7">
          <h2 id="emergencias" className="font-serif text-3xl">Emergências atendidas</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            {emergencies.map((emergency) => <li key={emergency}>{emergency}</li>)}
          </ul>
        </section>

        <section aria-labelledby="localizacao" className="border-t border-brand-900/15 pt-6 lg:col-span-2">
          <h2 id="localizacao" className="font-serif text-2xl">Onde fica a clínica</h2>
          <address className="mt-3 not-italic leading-relaxed">{petPointAddress}</address>
          <a href={petPointLocation.mapUrl} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
            <MapPin aria-hidden="true" className="size-4" />
            Ver no Google Maps
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </section>
      </div>
    </main>
  );
}
