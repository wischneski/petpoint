import type { ImageMetadata } from '@/types';

export const specialtyImages = {
  'clinica-geral': {
    url: '/images/clinica/clinica-geral.webp',
    alt: 'Profissional com prontuário na área de consulta veterinária, com um cão ao fundo',
    width: 1200,
    height: 801,
  },
  'oncologia-cirurgia': {
    url: '/images/clinica/oncologia.webp',
    alt: 'Mão com luva sustenta a pata de um cão durante atendimento veterinário',
    width: 328,
    height: 210,
  },
  odontologia: {
    url: '/images/clinica/odontologia.webp',
    alt: 'Equipe veterinária examina a boca e os dentes de um cão no consultório',
    width: 1200,
    height: 801,
  },
  vacinacao: {
    url: '/images/clinica/vacinacao.webp',
    alt: 'Profissional com luvas azuis aplica uma vacina no dorso de um gato',
    width: 1200,
    height: 800,
  },
  'raio-x-digital': {
    url: '/images/clinica/raio-x.webp',
    alt: 'Profissionais apontam a radiografia enquanto um cão pequeno aguarda na mesa de exame',
    width: 321,
    height: 238,
  },
  ultrassonografia: {
    url: '/images/clinica/ultrassonografia.webp',
    alt: 'Cão recebe ultrassonografia abdominal ao lado do monitor do exame',
    width: 318,
    height: 233,
  },
  endoscopia: {
    url: '/images/clinica/endoscopia.png',
    alt: 'Equipe veterinária usa um equipamento de endoscopia com imagem interna no monitor',
    width: 1024,
    height: 1024,
  },
  eletroquimioterapia: {
    url: '/images/clinica/eletroquimioterapia.png',
    alt: 'Equipe veterinária acompanha um animal na mesa de procedimentos ao lado de um equipamento de tratamento',
    width: 1024,
    height: 1024,
  },
  'urgencias-emergencias': {
    url: '/images/clinica/urgencia.webp',
    alt: 'Profissional enfaixa a pata de um cão durante atendimento veterinário',
    width: 1200,
    height: 800,
  },
} satisfies Record<string, ImageMetadata>;
