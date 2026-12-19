import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, MessageCircle } from 'lucide-react';
import { clinicContact, petShopContact, petShopPath, petShopPricingWhatsapp, veterinaryOnCallPath } from '@/features/services/contact';
import { petPointAddress, petPointHours, petPointLocation, siteOrigin } from '@/lib/petpoint-info';
import { serviceImages } from '@/lib/site-images';

const title = 'Pet Shop em Morro da Fumaça | PetPoint';
const description = 'Rações para cães e gatos, farmácia veterinária, higiene e acessórios na PetPoint, no Centro de Morro da Fumaça. Consulte estoque e preços no WhatsApp da loja.';
const url = `${siteOrigin}${petShopPath}`;
const image = serviceImages.petshop;
const textLink = 'font-semibold text-brand-900 underline underline-offset-4 hover:text-accent-700';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [image], type: 'website', locale: 'pt_BR', siteName: 'PetPoint' },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${siteOrigin}/#website` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@id': `${url}#service` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteOrigin}/` },
        { '@type': 'ListItem', position: 2, name: 'Pet Shop em Morro da Fumaça', item: url },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Pet Shop PetPoint',
      serviceType: 'Loja de produtos para animais',
      url,
      description,
      provider: { '@id': `${siteOrigin}/#business` },
      areaServed: { '@type': 'City', name: petPointLocation.city },
    },
  ],
};

const categories = [
  {
    title: 'Rações para cães e gatos',
    description: 'Há opções para filhotes, adultos e idosos, além de rações terapêuticas. Se você já usa uma ração específica, mande à loja uma foto da embalagem ou informe marca, linha e tamanho do pacote para facilitar a consulta.',
  },
  {
    title: 'Farmácia veterinária',
    description: 'Consulte a disponibilidade de medicamentos veterinários, antiparasitários e suplementos. Se seu pet já tem uma prescrição, informe o nome e a apresentação do produto e leve a receita quando exigida.',
  },
  {
    title: 'Higiene, acessórios e conforto',
    description: 'A loja reúne produtos de higiene, brinquedos, coleiras, escovas e camas. Ao perguntar por um acessório, diga o porte do animal e, se souber, informe a medida do pescoço ou do tórax.',
  },
  {
    title: 'Produtos para pequenos animais',
    description: 'A PetPoint também atende tutores de coelhos e hamsters na loja. Consulte a equipe com a espécie do seu pet e o item de que você precisa.',
  },
];

export default function PetShopPage() {
  return (
    <main className="bg-white text-brand-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <article>
        <header className="bg-brand-900 px-5 pb-8 pt-6 text-white sm:px-8 sm:pb-12 sm:pt-9">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Caminho da página" className="mb-5 flex items-center gap-2 text-sm text-white/75">
              <Link href="/" className="underline underline-offset-4 hover:text-white">Início</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Pet Shop</span>
            </nav>
            <div className="grid items-center gap-7 md:grid-cols-2 lg:gap-14">
              <div>
                <h1 className="font-serif text-[clamp(2.25rem,6vw,3.75rem)] leading-tight">
                  Pet Shop em Morro da Fumaça
                </h1>
                <p className="mt-4 max-w-xl leading-relaxed text-white/85 sm:text-lg">
                  No pet shop da PetPoint, no Centro de Morro da Fumaça, você encontra rações, produtos de farmácia veterinária, acessórios e itens de higiene. A loja fica no mesmo endereço da clínica e do banho e tosa.
                </p>
                <a href={petShopPricingWhatsapp} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-4 py-2 font-semibold text-brand-900 transition-colors hover:bg-brand-silver">
                  <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
                  Consultar estoque e preços
                </a>
              </div>
              <img src={image.url} alt={image.alt} width={image.width} height={image.height} fetchPriority="high" className="aspect-[3/2] w-full rounded-2xl object-cover" />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl space-y-10 px-5 py-9 sm:space-y-14 sm:px-8 sm:py-14">
          <section aria-labelledby="produtos">
            <h2 id="produtos" className="font-serif text-3xl sm:text-4xl">O que você encontra na loja</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {categories.map(({ title: categoryTitle, description: categoryDescription }) => (
                <div key={categoryTitle} className="rounded-2xl bg-brand-silver p-5">
                  <h3 className="font-serif text-xl">{categoryTitle}</h3>
                  <p className="mt-2 leading-relaxed text-brand-gray">{categoryDescription}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="loja-e-servicos" className="space-y-4 leading-relaxed text-brand-gray">
            <h2 id="loja-e-servicos" className="font-serif text-3xl text-brand-900 sm:text-4xl">Loja, clínica e banho e tosa no mesmo endereço</h2>
            <p>
              Para saber o preço de um produto, fale com a loja. Para agendar <Link href="/banho-e-tosa" className={textLink}>banho e tosa</Link>, use o mesmo WhatsApp e informe o porte e o tipo de pelagem do pet. Em caso de dúvidas sobre dieta terapêutica, sintomas ou medicação, fale com a <Link href="/clinica-veterinaria" className={textLink}>clínica veterinária da PetPoint</Link>.
            </p>
            <p>
              A clínica oferece <Link href="/clinica-veterinaria/clinica-geral" className={textLink}>clínica geral</Link>, <Link href="/clinica-veterinaria/vacinacao" className={textLink}>vacinação</Link>, <Link href="/clinica-veterinaria/odontologia" className={textLink}>odontologia veterinária</Link> e <Link href="/clinica-veterinaria/oncologia-cirurgia" className={textLink}>oncologia e cirurgia</Link>. Conheça o <Link href="/sobre#vinicius" className={textLink}>Dr. Vinicius Wischneski</Link>, diretor clínico com atuação em oncologia e cirurgia, e a <Link href="/sobre#larissa" className={textLink}>Dra. Larissa Wischneski</Link>, que atua em odontologia e clínica geral.
            </p>
            <p className="rounded-2xl border border-brand-900/15 p-5">
              Em caso de emergência, acione o <Link href={veterinaryOnCallPath} className={textLink}>plantão veterinário 24h em sobreaviso</Link> pelo telefone <a href={clinicContact.tel} className={`${textLink} whitespace-nowrap`}>{clinicContact.display}</a>. Fora do expediente presencial, confirme o atendimento antes de ir à clínica.
            </p>
          </section>

          <section aria-labelledby="visita" className="rounded-2xl bg-brand-silver p-5 sm:p-7">
            <h2 id="visita" className="font-serif text-3xl">Endereço, horários e WhatsApp da loja</h2>
            <address className="mt-4 not-italic leading-relaxed">{petPointAddress}</address>
            <ul className="mt-2 space-y-1 text-brand-gray">
              {petPointHours.map((hours) => <li key={hours}>{hours}</li>)}
            </ul>
            <p className="mt-3 leading-relaxed text-brand-gray">
              Pet shop e banho e tosa atendem pelo WhatsApp <a href={petShopContact.whatsapp} className={`${textLink} whitespace-nowrap`}>{petShopContact.display}</a>.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-5">
              <a href={petPointLocation.mapUrl} className={`${textLink} inline-flex min-h-11 items-center gap-2`}>
                <MapPin aria-hidden="true" className="size-4" />
                Como chegar
              </a>
              <Link href="/contato" className={`${textLink} inline-flex min-h-11 items-center`}>Ver todos os contatos</Link>
            </div>
          </section>

          <section aria-labelledby="perguntas">
            <h2 id="perguntas" className="font-serif text-3xl sm:text-4xl">Perguntas antes de comprar</h2>
            <div className="mt-3 divide-y divide-brand-900/10">
              <div className="py-4">
                <h3 className="font-semibold">Preciso ser cliente da clínica para comprar no pet shop?</h3>
                <p className="mt-2 text-brand-gray">A loja atende qualquer tutor durante o expediente. Você pode visitar o pet shop sem agendar consulta.</p>
              </div>
              <div className="py-4">
                <h3 className="font-semibold">Posso confirmar o preço de uma ração antes de sair de casa?</h3>
                <p className="mt-2 text-brand-gray">Sim. Envie o nome ou uma foto do produto e o tamanho da embalagem pelo <a href={petShopPricingWhatsapp} className={textLink}>WhatsApp da loja</a> para consultar preço e disponibilidade.</p>
              </div>
              <div className="py-4">
                <h3 className="font-semibold">A PetPoint vende ração terapêutica?</h3>
                <p className="mt-2 text-brand-gray">Sim. Consulte a loja com o nome da ração indicada pelo veterinário. Se precisar avaliar a dieta do seu pet, fale com a <Link href="/clinica-veterinaria/clinica-geral" className={textLink}>equipe de clínica geral</Link>.</p>
              </div>
              <div className="py-4">
                <h3 className="font-semibold">O pet shop abre aos domingos?</h3>
                <p className="mt-2 text-brand-gray">A loja funciona de segunda a sábado, nos horários acima. Aos domingos, o sobreaviso é para emergências veterinárias.</p>
              </div>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
