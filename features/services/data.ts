/**
 * features/services/data.ts
 *
 * Fonte única de verdade para os 3 cards de "Soluções Completas para o
 * Bem-Estar" (components/Services.tsx) e seus redirecionamentos.
 */

import { Activity, Scissors, ShoppingBag } from 'lucide-react';
import { serviceImages } from '@/lib/site-images';
import { petShopPath } from './contact';
import type { ServicePillar } from './types';

export const servicePillars: ServicePillar[] = [
  {
    slug: 'clinica-medica-cirurgica',
    title: 'Clínica Médica & Cirúrgica',
    description: 'Da prevenção a tratamentos complexos. Uma equipe preparada para diagnósticos rápidos e assertivos.',
    href: '/clinica-veterinaria',
    image: serviceImages.clinica,
    icon: Activity,
  },
  {
    slug: 'centro-de-estetica',
    title: 'Centro de Estética',
    description: 'Mais que um banho, uma renovação. Utilizamos produtos premium e técnicas que reduzem o estresse.',
    href: '/banho-e-tosa',
    image: serviceImages.estetica,
    icon: Scissors,
  },
  {
    slug: 'petshop-premium',
    title: 'PetShop Premium',
    description: 'Nutrição de alta performance, farmácia completa e acessórios selecionados para segurança e conforto.',
    href: petShopPath,
    image: serviceImages.petshop,
    icon: ShoppingBag,
  },
];
