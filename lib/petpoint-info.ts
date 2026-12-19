import {
  clinicContact,
  clinicPricingWhatsapp,
  petShopContact,
  petShopPath,
  petShopPricingWhatsapp,
} from '@/features/services/contact';

export const siteOrigin = 'https://www.meupetpoint.com.br';
export const petPointCnpj = '17.166.750/0001-30';
export const petPointLocation = {
  street: 'R. Teresa Mariana de Jesus, 135',
  neighborhood: 'Centro',
  city: 'Morro da Fumaça',
  region: 'SC',
  postalCode: '88830-000',
  country: 'BR',
  latitude: -28.6525571,
  longitude: -49.205784,
  mapUrl: 'https://www.google.com/maps/place/Pet+Point+Animal+%7C+Centro+Veterin%C3%A1rio+e+Petshop/@-28.6525571,-49.205784,17z/data=!4m14!1m7!3m6!1s0x95217b5243722259:0xd062d15b9cbcb65d!2sPet+Point+Animal+%7C+Centro+Veterin%C3%A1rio+e+Petshop!8m2!3d-28.6525571!4d-49.205784!16s%2Fg%2F11cm1jjl3n!3m5!1s0x95217b5243722259:0xd062d15b9cbcb65d!8m2!3d-28.6525571!4d-49.205784!16s%2Fg%2F11cm1jjl3n',
};

export const petPointAddress = `${petPointLocation.street}, ${petPointLocation.neighborhood}, ${petPointLocation.city} - ${petPointLocation.region}, ${petPointLocation.postalCode}`;

export const petPointSchedule = [
  { label: 'Segunda a sexta', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '18:30' },
  { label: 'Sábado', dayOfWeek: 'Saturday', opens: '07:30', closes: '12:00' },
];

function formatHour(time: string) {
  const [hours, minutes] = time.split(':');
  return `${Number(hours)}h${minutes === '00' ? '' : minutes}`;
}

export const petPointHours = petPointSchedule.map(({ label, opens, closes }) =>
  `${label}, das ${formatHour(opens)} às ${formatHour(closes)}`,
);

export const petPointServices = {
  'clinica-veterinaria': {
    name: 'Clínica Veterinária',
    path: '/clinica-veterinaria',
    description: 'Consultas, vacinação, odontologia, oncologia, cirurgia, exames e atendimento de urgência.',
    contact: clinicContact,
    pricingWhatsapp: clinicPricingWhatsapp,
  },
  'pet-shop': {
    name: 'Pet Shop',
    path: petShopPath,
    description: 'Alimentação, higiene, farmácia veterinária e acessórios para pets.',
    contact: petShopContact,
    pricingWhatsapp: petShopPricingWhatsapp,
  },
  'banho-e-tosa': {
    name: 'Banho e Tosa',
    path: '/banho-e-tosa',
    description: 'Serviços de banho, tosa e cuidados com a pelagem.',
    contact: petShopContact,
    pricingWhatsapp: petShopPricingWhatsapp,
  },
};

export const petPointPages = {
  sobre: { label: 'Sobre a PetPoint', url: `${siteOrigin}/sobre` },
  contato: { label: 'Contato e localização', url: `${siteOrigin}/contato` },
  guia: { label: 'Guia do Tutor', url: `${siteOrigin}/guia` },
  legal: { label: 'Termos de uso e privacidade', url: `${siteOrigin}/privacidade` },
};
