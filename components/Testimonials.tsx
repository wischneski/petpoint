import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { Reveal } from './ui/Reveal';

const reviews = [
  {
    author: 'Erick',
    authorUrl: 'https://www.google.com/maps/contrib/115553787263593820253/reviews?hl=pt-BR',
    reviewUrl: 'https://share.google/ZsycNwROZ7wiF9uC6',
    rating: 5,
    text: 'Sempre recebem os bichinhos com carinho, esclarecendo todas as dúvidas quanto aos procedimentos. Dedicação e cuidado de toda a equipe!',
  },
  {
    author: 'Vitória Pacheco',
    authorUrl: 'https://www.google.com/maps/contrib/112145475930124604742/reviews?hl=pt-BR',
    reviewUrl: 'https://share.google/1L8vPBjhwQV9GySWS',
    rating: 5,
    text: 'Muito boa! Atendimento maravilhoso e profissional excelentes.',
  },
  {
    author: 'Marcilane Cuker',
    authorUrl: 'https://www.google.com/maps/contrib/100227203800200844174/reviews?hl=pt-BR',
    reviewUrl: 'https://share.google/WjarcJbe0CQ16O5XH',
    rating: 5,
    text: 'Meninas muito simpáticas doutoras agradáveis e muito top aconselho muito a clínica para as pessoas',
  },
];

const mapsUrl = 'https://www.google.com/maps?cid=15015794299008497245&hl=pt-BR';

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-900 text-white relative overflow-hidden below-fold">
      <div className="absolute top-0 left-0 w-64 h-64 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(207,46,120,0.10) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 right-0 w-96 h-96 translate-x-1/2 translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 70%)' }} />

      <div className="container mx-auto px-6 relative z-20">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <h2 className="font-serif text-3xl md:text-5xl mb-4">
              Histórias de quem faz parte da nossa família
            </h2>
            <div className="w-24 h-1 bg-accent-500 mx-auto rounded-full" />
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {reviews.map(({ author, authorUrl, reviewUrl, rating, text }) => (
              <figure key={reviewUrl} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <Quote aria-hidden="true" className="size-7 text-accent-400" />
                  <div role="img" aria-label={`Avaliação: ${rating} de 5 estrelas`} className="flex gap-1 text-yellow-400">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        aria-hidden="true"
                        className={`size-4 ${index < rating ? 'fill-current' : 'text-white/30'}`}
                      />
                    ))}
                  </div>
                </div>
                <blockquote cite={reviewUrl} className="my-5 grow text-lg leading-relaxed text-gray-100">
                  <p>{text}</p>
                </blockquote>
                <figcaption className="grid gap-1 border-t border-white/10 pt-4">
                  <a href={authorUrl} target="_blank" rel="noreferrer" className="w-fit font-semibold hover:underline">
                    {author}
                  </a>
                  <a
                    href={reviewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-brand-200 underline-offset-4 hover:underline"
                    aria-label={`Ler avaliação de ${author} no Google`}
                  >
                    Ler avaliação no Google
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 flex justify-center">
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-center text-sm font-semibold transition-colors hover:bg-white/10">
            Ver todas as avaliações no Google
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
