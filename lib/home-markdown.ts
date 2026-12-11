import { clinicContact, clinicPricingWhatsapp, petShopContact, petShopPricingWhatsapp } from '@/features/services/contact';
import { petPointAddress, petPointHours, petPointPages, petPointServices, siteOrigin } from '@/lib/petpoint-info';

export const markdownContentType = 'text/markdown; charset=utf-8';
export const homeDiscoveryLinks = '</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown"; hreflang="pt-BR"';

const services = Object.entries(petPointServices)
  .map(([slug, service]) => `- [${service.name}](${siteOrigin}/${slug}) — ${service.description}`);

const pages = Object.values(petPointPages).map(({ label, url }) => `- [${label}](${url})`);

export const homeMarkdown = [
  '# PetPoint em Morro da Fumaça',
  '',
  'Clínica veterinária, pet shop e banho e tosa para cães e gatos no mesmo endereço em Morro da Fumaça, Santa Catarina.',
  '',
  '## Serviços',
  ...services,
  '',
  '## Equipe veterinária',
  '- Dr. Vinicius Wischneski, diretor clínico, oncologia e cirurgia de pequenos animais (CRMV-SC 8434).',
  '- Dra. Larissa Wischneski, odontologia veterinária e clínica geral.',
  '',
  '## Contato e valores',
  `- ${petPointAddress}`,
  ...petPointHours.map((hours) => `- ${hours}.`),
  `- Clínica veterinária: ${clinicContact.display}. [Consultar valores da clínica pelo WhatsApp](${clinicPricingWhatsapp}).`,
  `- Pet shop e banho e tosa: ${petShopContact.display}. [Consultar valores do pet shop e banho e tosa pelo WhatsApp](${petShopPricingWhatsapp}).`,
  '',
  '## Páginas da PetPoint',
  ...pages,
  '',
].join('\n');

export function prefersMarkdown(accept: string): boolean {
  const weights = new Map<string, number>();
  for (const entry of accept.toLowerCase().split(',')) {
    const [mediaType, ...parameters] = entry.split(';').map((part) => part.trim());
    const qualityParameter = parameters.find((parameter) => /^q\s*=/.test(parameter));
    const weight = qualityParameter === undefined ? 1 : Number(qualityParameter.split('=')[1]);
    if (weight >= 0 && weight <= 1) weights.set(mediaType, Math.max(weight, weights.get(mediaType) ?? 0));
  }

  const markdown = weights.get('text/markdown') ?? 0;
  const html = weights.get('text/html') ?? weights.get('text/*') ?? weights.get('*/*') ?? 0;
  return markdown > 0 && markdown >= html;
}
