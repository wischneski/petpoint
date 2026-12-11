'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { petPointServices } from '@/lib/petpoint-info';

type Area = keyof typeof petPointServices;

const areas: { id: Area; label: string; description: string; question: (pet: string) => string; intro: string }[] = [
  {
    id: 'clinica-veterinaria',
    label: 'Clínica',
    description: 'Percebi uma alteração no meu pet',
    question: (pet) => `O que você percebeu de diferente com ${pet}? Se souber, conte desde quando.`,
    intro: 'Gostaria de conversar com a clínica sobre uma alteração que percebi.',
  },
  {
    id: 'pet-shop',
    label: 'Loja',
    description: 'Quero comprar ou saber sobre um produto',
    question: () => 'Qual produto você procura? Se souber a marca ou o tamanho, pode me contar também.',
    intro: 'Gostaria de ajuda da loja com um produto.',
  },
  {
    id: 'banho-e-tosa',
    label: 'Banho e tosa',
    description: 'Quero agendar ou consultar valores',
    question: (pet) => `O que você tem em mente para ${pet}? Pode me dizer qual serviço quer marcar ou de qual gostaria de saber o valor.`,
    intro: 'Gostaria de falar com a equipe de banho e tosa.',
  },
];

const fieldStyle = 'min-h-11 w-full rounded-lg border border-brand-200 bg-white px-3 py-2.5 text-base text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700';
const buttonStyle = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:opacity-50';

export default function AtendimentoChat() {
  const [step, setStep] = useState(0);
  const [responsavel, setResponsavel] = useState('');
  const [pet, setPet] = useState('');
  const [areaId, setAreaId] = useState<Area | null>(null);
  const [detail, setDetail] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(false);

  const area = areas.find(({ id }) => id === areaId);
  const firstName = responsavel.trim().split(/\s+/)[0];
  const petName = pet.trim();
  const prompts = [
    'Oi! Que bom ter você aqui. Como posso chamar você?',
    `Prazer, ${firstName}! Como seu pet se chama?`,
    `Como podemos ajudar você e ${petName}?`,
    area?.question(petName),
    `Obrigada, ${firstName}. Deixei sua mensagem pronta. Dá uma olhada antes de abrir o WhatsApp.`,
  ];
  const previousAnswers = [null, responsavel.trim(), petName, area?.label];
  const inputValue = step === 0 ? responsavel : step === 1 ? pet : detail;
  const message = area && `Oi, equipe da PetPoint! Meu nome é ${responsavel.trim()} e meu pet se chama ${petName}.\n\n${area.intro}\n\n${detail.trim()}`;
  const whatsapp = area && message && `${petPointServices[area.id].contact.whatsapp}?${new URLSearchParams({ text: message })}`;

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    contentRef.current?.querySelector<HTMLElement>('input, textarea, button, [tabindex="-1"]')?.focus();
  }, [step]);

  function goTo(next: number) {
    shouldFocus.current = true;
    setStep(next);
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inputValue.trim()) goTo(step + 1);
  }

  function chooseArea(id: Area) {
    if (id !== areaId) setDetail('');
    setAreaId(id);
    goTo(3);
  }

  return (
    <section id="chat-atendimento" aria-labelledby="chat-atendimento-titulo" className="scroll-mt-28 bg-brand-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
        <div className="bg-brand-900 px-5 py-4 text-white sm:px-7">
          <h2 id="chat-atendimento-titulo" className="font-serif text-2xl">Fale com a PetPoint</h2>
        </div>
        <div className="grid gap-4 p-4 sm:p-6">
          <div aria-live="polite" aria-atomic="true" className="grid gap-3">
            {previousAnswers[step] && (
              <p className="max-w-[90%] justify-self-end break-words whitespace-pre-wrap rounded-xl rounded-tr-sm bg-brand-900 px-4 py-2.5 text-sm leading-relaxed text-white">
                {previousAnswers[step]}
              </p>
            )}
            <p className="max-w-[90%] justify-self-start rounded-xl rounded-tl-sm bg-brand-50 px-4 py-2.5 text-sm leading-relaxed text-brand-900 sm:text-base">
              {prompts[step]}
            </p>
          </div>

          <div ref={contentRef}>
            {step === 2 ? (
              <div className="grid gap-2 sm:grid-cols-3">
                {areas.map(({ id, label, description }) => (
                  <button key={id} type="button" onClick={() => chooseArea(id)} className="min-h-12 rounded-lg border border-brand-200 px-3 py-2.5 text-left text-brand-900 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="block text-xs leading-snug text-brand-gray">{description}</span>
                  </button>
                ))}
              </div>
            ) : step === 4 && whatsapp ? (
              <div className="grid gap-3">
                <div tabIndex={-1} className="min-w-0 break-words whitespace-pre-wrap rounded-lg border border-brand-100 px-4 py-3 text-sm text-brand-900">
                  {message}
                </div>
                <a href={whatsapp} target="_blank" rel="noreferrer" className={`${buttonStyle} justify-self-start`}>Continuar no WhatsApp</a>
                <p className="text-sm text-brand-gray">A recepção recebe o pedido quando você enviar a mensagem na conversa.</p>
              </div>
            ) : (
              <form key={step} action="/contato#agendamento" onSubmit={advance} className="grid gap-2">
                <label htmlFor="resposta-atendimento" className="text-sm font-semibold text-brand-900">
                  {step === 0 ? 'Seu nome' : step === 1 ? 'Nome do pet' : 'Sua resposta'}
                </label>
                <div className="flex flex-col items-start gap-2 sm:flex-row">
                  {step === 3 ? (
                    <textarea id="resposta-atendimento" value={detail} onChange={(event) => setDetail(event.target.value)} required rows={2} maxLength={500} className={`${fieldStyle} resize-y`} />
                  ) : (
                    <input id="resposta-atendimento" type="text" value={inputValue} onChange={(event) => (step === 0 ? setResponsavel : setPet)(event.target.value)} autoComplete={step === 0 ? 'name' : 'off'} autoCapitalize="words" required maxLength={60} className={fieldStyle} />
                  )}
                  <button type="submit" disabled={!inputValue.trim()} className={`${buttonStyle} w-full shrink-0 sm:w-auto`}>Continuar</button>
                </div>
              </form>
            )}
          </div>

          {step > 0 && (
            <button type="button" onClick={() => goTo(step - 1)} className="min-h-11 justify-self-start text-sm font-semibold text-brand-700 underline-offset-4 hover:underline">
              {step === 4 ? 'Editar resposta' : 'Voltar'}
            </button>
          )}
          <noscript>
            <p className="text-sm"><a href="/contato#agendamento" className="underline">Ver os canais de atendimento da PetPoint</a></p>
          </noscript>
        </div>
      </div>
    </section>
  );
}
