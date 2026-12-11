'use client';

import { useEffect } from 'react';
import { petPointTools } from '@/lib/petpoint-tools';

type ModelContext = {
  registerTool(tool: (typeof petPointTools)[number]): unknown;
};

const registeredContexts = new WeakSet<ModelContext>();

export default function PetPointWebMcp() {
  useEffect(() => {
    const modelContext = (document as Document & { modelContext?: ModelContext }).modelContext
      ?? (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (typeof modelContext?.registerTool !== 'function' || registeredContexts.has(modelContext)) return;

    registeredContexts.add(modelContext);
    for (const tool of petPointTools) {
      void (async () => modelContext.registerTool(tool))().catch((error: unknown) => {
        console.warn(`Falha ao registrar a ferramenta WebMCP ${tool.name}.`, error);
      });
    }
  }, []);

  return null;
}
