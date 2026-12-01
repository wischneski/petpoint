import type { ImageMetadata } from '@/types';

export const sitePreviewImage: ImageMetadata = {
  url: '/images/meta/og-image.webp',
  alt: 'Logotipo da PetPoint Clínica Veterinária e Estética',
  width: 1200,
  height: 630,
};

export const serviceImages = {
  clinica: {
    url: '/images/services/clinica.webp',
    alt: 'Corgi na mesa de exame enquanto a equipe veterinária prepara o atendimento',
    width: 1200,
    height: 800,
  },
  estetica: {
    url: '/images/services/estetica.webp',
    alt: 'Golden retriever com a pelagem molhada durante o banho no centro de estética pet',
    width: 1200,
    height: 800,
  },
  petshop: {
    url: '/images/services/petshop.webp',
    alt: 'Tutores seguram um gato e uma caixa de transporte entre as prateleiras de um pet shop',
    width: 1200,
    height: 960,
  },
} satisfies Record<string, ImageMetadata>;

export const dogImage: ImageMetadata = {
  url: '/images/petshop/caes.webp',
  alt: 'Dois cães de pequeno porte correm juntos ao ar livre',
  width: 900,
  height: 600,
};

export const catImage: ImageMetadata = {
  url: '/images/petshop/gatos.webp',
  alt: 'Gato preto e branco com as patas apoiadas na borda de uma caixa',
  width: 900,
  height: 600,
};
