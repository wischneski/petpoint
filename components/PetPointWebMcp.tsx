import { petPointBusinessInfo, petPointServiceInfo, petPointToolErrors, petPointTools } from '@/lib/petpoint-tools';

const publicTools = JSON.stringify({
  definitions: petPointTools.map(({ name, description, inputSchema, annotations }) => ({
    name, description, inputSchema, annotations,
  })),
  business: petPointBusinessInfo,
  services: petPointServiceInfo,
  errors: petPointToolErrors,
}).replace(/</g, '\\u003c');

// Run during HTML parsing so agent discovery does not depend on React or a fetched script.
const registrationScript = `(() => {
  const context = typeof document.modelContext?.registerTool === 'function'
    ? document.modelContext
    : navigator.modelContext;
  if (typeof context?.registerTool !== 'function') return;

  const { definitions, business, services, errors } = ${publicTools};
  const callbacks = {
    obter_informacoes_petpoint(input = {}) {
      if (Object.keys(input).length) throw new Error(errors.business);
      return business;
    },
    consultar_servico_petpoint(input = {}) {
      if (Object.keys(input).length !== 1 || typeof input.area !== 'string' || !Object.hasOwn(services, input.area)) {
        throw new Error(errors.service);
      }
      return services[input.area];
    },
  };

  const registered = Promise.all(definitions.map(async (definition) => {
    try {
      await context.registerTool({ ...definition, execute: callbacks[definition.name] });
    } catch (error) {
      console.warn('Falha no registro WebMCP de ' + definition.name, error);
    }
  }));
  if (typeof context.waitForToolsUntil === 'function') {
    context.waitForToolsUntil(registered);
  }
})();`;

export default function PetPointWebMcp() {
  return <script id="petpoint-webmcp" dangerouslySetInnerHTML={{ __html: registrationScript }} />;
}
