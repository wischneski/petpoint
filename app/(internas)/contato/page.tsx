import type { Metadata } from 'next';
import Contato from '@/components/Contato';
import AtendimentoChat from '@/components/AtendimentoChat';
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
      <AtendimentoChat />
    </main>
  );
}
