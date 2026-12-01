import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import ServiceBar from '@/components/ServiceBar';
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
      <Navbar />
      <main>
        <Hero />
        <ServiceBar />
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
