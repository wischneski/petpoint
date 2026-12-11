import { petPointAddress, petPointHours, petPointPages, petPointServices, siteOrigin } from '@/lib/petpoint-info';

const serviceSlugs = Object.keys(petPointServices);
const readOnly = { readOnlyHint: true, openWorldHint: false };

export const petPointTools = [
  {
    name: 'obter_informacoes_petpoint',
    description: 'Consulta o endereço, os horários regulares e as páginas institucionais da PetPoint em Morro da Fumaça, SC.',
    inputSchema: { type: 'object' as const, properties: {}, additionalProperties: false },
    annotations: readOnly,
    execute(input: Record<string, unknown> = {}) {
      if (Object.keys(input).length) throw new Error('Esta ferramenta não recebe parâmetros.');

      return {
        nome: 'PetPoint',
        endereco: petPointAddress,
        horariosRegulares: petPointHours,
        paginas: petPointPages,
        areas: serviceSlugs,
      };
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
      if (Object.keys(input).length !== 1 || typeof area !== 'string' || !Object.hasOwn(petPointServices, area)) {
        throw new Error('Escolha clinica-veterinaria, pet-shop ou banho-e-tosa no campo area.');
      }

      const service = petPointServices[area as keyof typeof petPointServices];
      return {
        nome: service.name,
        descricao: service.description,
        pagina: `${siteOrigin}/${area}`,
        telefone: service.contact.display,
        whatsapp: service.contact.whatsapp,
        comoConsultarValores: service.pricingWhatsapp,
      };
    },
  },
];
