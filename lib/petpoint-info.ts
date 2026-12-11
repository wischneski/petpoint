import {
  clinicContact,
  clinicPricingWhatsapp,
  petShopContact,
  petShopPricingWhatsapp,
} from '@/features/services/contact';

export const siteOrigin = 'https://www.meupetpoint.com.br';
export const petPointAddress = 'R. Teresa Mariana de Jesus, 135, Centro, Morro da Fumaça - SC, 88830-000';
export const petPointHours = ['Segunda a sexta, das 7h30 às 18h30', 'Sábado, das 7h30 às 12h'];

export const petPointServices = {
  'clinica-veterinaria': {
    name: 'Clínica Veterinária',
    description: 'Consultas, vacinação, odontologia, oncologia, cirurgia, exames e atendimento de urgência.',
    contact: clinicContact,
    pricingWhatsapp: clinicPricingWhatsapp,
  },
  'pet-shop': {
    name: 'Pet Shop',
    description: 'Alimentação, higiene, farmácia veterinária e acessórios para pets.',
    contact: petShopContact,
    pricingWhatsapp: petShopPricingWhatsapp,
  },
  'banho-e-tosa': {
    name: 'Banho e Tosa',
    description: 'Serviços de banho, tosa e cuidados com a pelagem.',
    contact: petShopContact,
    pricingWhatsapp: petShopPricingWhatsapp,
  },
};

export const petPointPages = {
  sobre: { label: 'Sobre a PetPoint', url: `${siteOrigin}/sobre` },
  contato: { label: 'Contato e localização', url: `${siteOrigin}/contato` },
  guia: { label: 'Guia do Tutor', url: `${siteOrigin}/guia` },
  legal: { label: 'Informações legais e privacidade', url: `${siteOrigin}/informacoes-legais` },
};
