import type { Metadata } from 'next';
import Contato from '@/components/Contato';
import { petPointServices } from '@/lib/petpoint-info';
import { sitePreviewImage } from '@/lib/site-images';

const url = 'https://www.meupetpoint.com.br/contato';
const title = 'Contato e Localização | PetPoint em Morro da Fumaça';
const description = 'Veja o endereço, os horários e os telefones da PetPoint em Morro da Fumaça. Fale com a clínica ou com o Pet Shop e Banho e Tosa.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', locale: 'pt_BR', siteName: 'PetPoint', images: [sitePreviewImage] },
  twitter: { card: 'summary_large_image', title, description, images: [sitePreviewImage] },
};

export default function ContatoPage() {
  return (
    <main>
      <Contato standalone />
      <form
        action="/contato/canal"
        method="get"
        {...{
          toolname: 'abrir_canal_atendimento_petpoint',
          tooldescription: 'Abre o canal de atendimento da PetPoint para a área escolhida.',
          toolautosubmit: '',
        }}
        className="flex flex-wrap items-center justify-center gap-3 border-b border-brand-100 bg-white px-5 py-4 text-sm text-brand-900"
      >
        <label htmlFor="area-atendimento" className="font-semibold">Contato por área</label>
        <select id="area-atendimento" name="area" required className="min-h-11 max-w-full rounded-lg border border-brand-200 bg-white px-3">
          {Object.entries(petPointServices).map(([area, service]) => (
            <option key={area} value={area}>{service.name}</option>
          ))}
        </select>
        <button type="submit" className="min-h-11 rounded-lg bg-brand-700 px-4 font-semibold text-white hover:bg-brand-900">Ver contato</button>
      </form>
    </main>
  );
}
