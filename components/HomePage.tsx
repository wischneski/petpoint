import { Hero } from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Estetica from '@/components/Estetica';
import PetShop from '@/components/PetShop';
import Clinica from '@/components/Clinica';
import Team from '@/components/Team';
import GuiaDoTutor from '@/components/GuiaDoTutor';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Insta from '@/components/Insta';
import Contato from '@/components/Contato';
import Footer from '@/components/Footer';
import type { GuidePostMeta } from '@/features/guia/types';

interface HomePageProps {
  posts: GuidePostMeta[];
}

export default function HomePage({ posts }: HomePageProps) {
  return (
    <>
      <main>
        <Hero />
        <nav aria-label="Informações da PetPoint" className="flex flex-wrap justify-center gap-x-5 border-b border-brand-100 bg-white px-4 py-1 text-sm font-semibold text-brand-700 sm:gap-x-8">
          <a href="/sobre" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Sobre a PetPoint</a>
          <a href="/contato" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Contato</a>
          <a href="/informacoes-legais" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Termos de uso e privacidade</a>
        </nav>
        <About />
        <Services />
        <Estetica />
        <PetShop />
        <Clinica />
        <Team />
        <GuiaDoTutor posts={posts} />
        <Testimonials />
        <FAQ />
        <Insta />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
