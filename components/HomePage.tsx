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
import AtendimentoChat from '@/components/AtendimentoChat';
import Footer from '@/components/Footer';
import type { GuidePostMeta } from '@/features/guia/types';
import { petPointServices } from '@/lib/petpoint-info';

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
        <AtendimentoChat />
        <form
          action="/contato/canal"
          method="get"
          {...{
            toolname: 'abrir_canal_atendimento_petpoint',
            tooldescription: 'Abre a página de contato da PetPoint no canal de atendimento da área escolhida.',
            toolautosubmit: '',
          }}
          className="flex flex-wrap items-center justify-center gap-3 border-b border-brand-100 bg-white px-5 py-4 text-sm text-brand-900"
        >
          <label htmlFor="area-atendimento" className="font-semibold">Qual atendimento você procura?</label>
          <select
            id="area-atendimento"
            name="area"
            required
            className="min-h-11 max-w-full rounded-lg border border-brand-200 bg-white px-3"
          >
            {Object.entries(petPointServices).map(([area, service]) => (
              <option key={area} value={area}>{service.name}</option>
            ))}
          </select>
          <button type="submit" className="min-h-11 rounded-lg bg-brand-700 px-4 font-semibold text-white hover:bg-brand-900">
            Ver contato
          </button>
        </form>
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
