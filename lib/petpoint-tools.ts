import { petPointAddress, petPointHours, petPointPages, petPointServices, siteOrigin } from '@/lib/petpoint-info';

const serviceSlugs = Object.keys(petPointServices) as (keyof typeof petPointServices)[];
const readOnly = { readOnlyHint: true, openWorldHint: false };

export const petPointBusinessInfo = {
  nome: 'PetPoint',
  endereco: petPointAddress,
  horariosRegulares: petPointHours,
  paginas: petPointPages,
  areas: serviceSlugs,
};

export const petPointServiceInfo = Object.fromEntries(serviceSlugs.map((area) => {
  const service = petPointServices[area];
  return [area, {
    nome: service.name,
    descricao: service.description,
    pagina: `${siteOrigin}${service.path}`,
    telefone: service.contact.display,
    whatsapp: service.contact.whatsapp,
    comoConsultarValores: service.pricingWhatsapp,
  }];
}));

export const petPointToolErrors = {
  business: 'Esta ferramenta não recebe parâmetros.',
  service: `Escolha ${serviceSlugs.join(', ')} no campo area.`,
};

export const petPointTools = [
  {
    name: 'obter_informacoes_petpoint',
    description: 'Consulta o endereço, os horários regulares e as páginas institucionais da PetPoint em Morro da Fumaça, SC.',
    inputSchema: { type: 'object' as const, properties: {}, additionalProperties: false },
    annotations: readOnly,
    execute(input: Record<string, unknown> = {}) {
      if (Object.keys(input).length) throw new Error(petPointToolErrors.business);
      return petPointBusinessInfo;
    },
  },
  {
    name: 'consultar_servico_petpoint',
    description: 'Consulta o serviço, telefone e WhatsApp para perguntar valores na clínica veterinária, pet shop ou banho e tosa.',
    inputSchema: {
      type: 'object' as const,
      properties: { area: { type: 'string', enum: serviceSlugs, description: 'Área da PetPoint para a qual deseja consultar serviços e valores.' } },
      required: ['area'],
      additionalProperties: false,
    },
    annotations: readOnly,
    execute(input: Record<string, unknown>) {
      const { area } = input;
      if (Object.keys(input).length !== 1 || typeof area !== 'string' || !Object.hasOwn(petPointServiceInfo, area)) {
        throw new Error(petPointToolErrors.service);
      }

      return petPointServiceInfo[area];
    },
  },
];
