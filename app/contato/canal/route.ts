const contactAnchors = new Map([
  ['clinica-veterinaria', 'whatsapp-clinica'],
  ['pet-shop', 'whatsapp-loja'],
  ['banho-e-tosa', 'whatsapp-loja'],
]);

export function GET(request: Request) {
  const area = new URL(request.url).searchParams.get('area') ?? '';
  const anchor = contactAnchors.get(area) ?? 'agendamento';

  return new Response(null, {
    status: 303,
    headers: { Location: `/contato#${anchor}` },
  });
}
