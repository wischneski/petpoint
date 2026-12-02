import type { Metadata } from 'next';
import Link from 'next/link';
import About from '@/components/About';
import Team from '@/components/Team';
import { sitePreviewImage } from '@/lib/site-images';

const url = 'https://www.meupetpoint.com.br/sobre';
const title = 'Sobre a PetPoint | Clínica Veterinária e Pet Shop em Morro da Fumaça';
const description = 'Conheça a equipe e a estrutura da PetPoint em Morro da Fumaça, com clínica veterinária, pet shop e banho e tosa no mesmo endereço.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', locale: 'pt_BR', siteName: 'PetPoint', images: [sitePreviewImage] },
  twitter: { card: 'summary_large_image', title, description, images: [sitePreviewImage] },
};

export default function SobrePage() {
  return (
    <main>
      <header className="bg-brand-900 pb-16 pt-14 text-white lg:pt-12">
        <div className="container mx-auto px-6">
          <h1 className="font-serif text-4xl leading-tight md:text-6xl">Sobre a PetPoint</h1>
          <p className="mt-4 max-w-xl text-lg text-white/75">
            Clínica veterinária, pet shop e banho e tosa no mesmo endereço em Morro da Fumaça.
          </p>
          <Link href="/contato" className="mt-6 inline-block font-semibold text-white underline underline-offset-4 hover:text-accent-300">
            Ver endereço e horários
          </Link>
        </div>
      </header>
      <About />
      <Team />
    </main>
  );
}
