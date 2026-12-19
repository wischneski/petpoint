/**
 * features/services/types.ts — Service Pillars Domain Types
 *
 * Os 3 pilares exibidos nos cards "Soluções Completas para o Bem-Estar"
 * (components/Services.tsx). Clínica já tem conteúdo rico e um hub próprio
 * em /clinica-veterinaria — aqui ela só aponta pra lá via `href`. Estética
 * e Pet Shop ganham páginas próprias em /banho-e-tosa e /pet-shop-morro-da-fumaca.
 */

import type { LucideIcon } from 'lucide-react';
import type { ImageMetadata } from '@/types';

export interface ServicePillar {
  slug: string;
  title: string;
  description: string; // usado no card da home
  href: string;         // destino do botão "Explorar"
  image: ImageMetadata;
  icon: LucideIcon;
}
