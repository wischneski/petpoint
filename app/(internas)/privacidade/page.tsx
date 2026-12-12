import type { Metadata } from 'next';
import { clinicContact } from '@/features/services/contact';
import { petPointAddress, petPointPages } from '@/lib/petpoint-info';

const { label: title, url } = petPointPages.legal;
const description = 'Saiba quem mantém o site da PetPoint e como funcionam o contato, os serviços externos e a privacidade na navegação.';

export const metadata: Metadata = {
  title: `${title} | PetPoint`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website' },
};

export default function PrivacyPage() {
  return (
    <main className="bg-brand-silver px-6 pb-20 pt-14 lg:pt-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl leading-tight text-brand-900 md:text-5xl">{title}</h1>
        <div className="mt-8 space-y-8 leading-relaxed">
          <section aria-labelledby="responsavel">
            <h2 id="responsavel" className="mb-2 text-xl font-semibold text-brand-900">Responsável pelo site</h2>
            <p>A PetPoint mantém este site institucional para apresentar sua clínica veterinária, seu pet shop e seus serviços de banho e tosa.</p>
            <p className="mt-2"><strong>Endereço</strong> {petPointAddress}</p>
            <p className="mt-2"><a href="/sobre" className="font-medium text-brand-700 underline underline-offset-4">Conheça a PetPoint e a equipe</a></p>
          </section>
          <section aria-labelledby="termos-de-uso">
            <h2 id="termos-de-uso" className="mb-2 text-xl font-semibold text-brand-900">Termos de uso</h2>
            <p>Use este site para conhecer os serviços da PetPoint, consultar materiais educativos e localizar os canais de atendimento. Confirme valores, disponibilidade de produtos, horários e condições de atendimento diretamente com a equipe. A avaliação de cada pet é feita pela equipe veterinária.</p>
          </section>
          <section aria-labelledby="privacidade">
            <h2 id="privacidade" className="mb-2 text-xl font-semibold text-brand-900">Privacidade na navegação e no contato</h2>
            <p>As curtidas nos artigos são guardadas no armazenamento local do navegador. Ao abrir o mapa ou acessar o WhatsApp, o Instagram ou outros links externos, esses serviços aplicam suas próprias regras de privacidade.</p>
            <p className="mt-2">Ao iniciar uma conversa pelo WhatsApp, envie apenas as informações necessárias para o atendimento. Para dúvidas sobre privacidade ou dados enviados à PetPoint, fale com a equipe pelo <a href={clinicContact.whatsapp} className="font-medium text-brand-700 underline underline-offset-4">WhatsApp {clinicContact.display}</a> ou consulte a <a href="/contato" className="font-medium text-brand-700 underline underline-offset-4">página de contato</a>.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
