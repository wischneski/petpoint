export interface AuthorProfile {
  anchor: string;
  image: string;
  role: string;
  description: string;
  crmv?: string;
}

const AUTHOR_PROFILES: Record<string, AuthorProfile> = {
  'Dr. Vinicius Wischneski': {
    anchor: 'vinicius',
    image: '/images/team/vini.webp',
    role: 'Diretor Clínico',
    description: 'Médico-veterinário com atuação em oncologia e cirurgia de pequenos animais.',
    crmv: 'CRMV-SC 8434',
  },
  'Dra. Larissa Wischneski': {
    anchor: 'larissa',
    image: '/images/team/larissa.png',
    role: 'Odontologia Veterinária',
    description: 'Médica-veterinária com atuação em odontologia e clínica geral.',
  },
};

export function getAuthorProfile(author: string): AuthorProfile | null {
  return AUTHOR_PROFILES[author] ?? null;
}
