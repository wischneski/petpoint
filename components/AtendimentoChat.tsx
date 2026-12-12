'use client';

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle, PawPrint, Phone, Scissors, ShoppingBag, Stethoscope, X } from 'lucide-react';
import { petPointServices } from '@/lib/petpoint-info';

type Area = keyof typeof petPointServices;

const areas = {
  'clinica-veterinaria': {
    label: 'Clínica', description: 'Percebi uma alteração no meu pet', icon: Stethoscope,
    question: (pet: string) => `O que você percebeu de diferente com ${pet}? Se souber, conte desde quando.`,
    intro: 'Gostaria de conversar com a clínica sobre uma alteração que percebi.',
  },
  'pet-shop': {
    label: 'Loja', description: 'Quero comprar ou saber sobre um produto', icon: ShoppingBag,
    question: () => 'Qual produto você procura? Se souber a marca ou o tamanho, pode me contar também.',
    intro: 'Gostaria de ajuda da loja com um produto.',
  },
  'banho-e-tosa': {
    label: 'Banho e tosa', description: 'Quero agendar ou consultar valores', icon: Scissors,
    question: (pet: string) => `O que você tem em mente para ${pet}? Pode me dizer qual serviço quer marcar ou de qual gostaria de saber o valor.`,
    intro: 'Gostaria de falar com a equipe de banho e tosa.',
  },
};

const areaIds = Object.keys(areas) as Area[];
const fieldStyle = 'min-h-11 w-full rounded-xl border border-brand-200 bg-white px-3.5 py-2.5 text-base text-brand-900 focus:border-brand-700 focus:outline-2 focus:outline-offset-1 focus:outline-brand-700';

export default function AtendimentoChat() {
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLAnchorElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const conversation = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [responsavel, setResponsavel] = useState('');
  const [pet, setPet] = useState('');
  const [areaId, setAreaId] = useState<Area | null>(null);
  const [detail, setDetail] = useState('');

  const area = areaId && areas[areaId];
  const firstName = responsavel.trim().split(/\s+/)[0];
  const petName = pet.trim();
  const prompts = [
    'Oi! Que bom ter você aqui. Como posso chamar você?',
    `Prazer, ${firstName}! Como seu pet se chama?`,
    `Como podemos ajudar você e ${petName}?`,
    area ? area.question(petName) : '',
  ];
  const answers = [responsavel.trim(), petName, area?.label];
  const canContinue = step === 0 ? Boolean(firstName) : step === 1 ? Boolean(petName) : Boolean(detail.trim() && area);

  useEffect(() => {
    if (!dialog.current?.open) return;
    form.current?.querySelector<HTMLElement>('input, textarea, [data-chat-choice]')?.focus({ preventScroll: true });
    if (conversation.current) conversation.current.scrollTop = conversation.current.scrollHeight;
  }, [step]);

  useEffect(() => {
    const viewport = window.visualViewport;
    const sheet = dialog.current;
    if (!viewport || !sheet) return;

    const syncViewport = () => {
      sheet.style.setProperty('--chat-viewport-height', `${viewport.height}px`);
      sheet.style.setProperty('--chat-viewport-bottom', `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`);
    };

    syncViewport();
    viewport.addEventListener('resize', syncViewport);
    viewport.addEventListener('scroll', syncViewport);
    return () => {
      viewport.removeEventListener('resize', syncViewport);
      viewport.removeEventListener('scroll', syncViewport);
    };
  }, []);

  function openChat(event: MouseEvent<HTMLAnchorElement>) {
    const sheet = dialog.current;
    if (!sheet || typeof sheet.showModal !== 'function') return;
    event.preventDefault();
    sheet.showModal();
    title.current?.focus();
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canContinue) return;

    if (step < 2) {
      setStep(step + 1);
      return;
    }

    if (step !== 3 || !areaId || !area) return;
    const message = `Oi, equipe da PetPoint! Meu nome é ${responsavel.trim()} e meu pet se chama ${petName}.\n\n${area.intro}\n\n${detail.trim()}`;
    const whatsapp = petPointServices[areaId].contact.whatsapp;
    window.location.assign(`${whatsapp}?${new URLSearchParams({ text: message })}`);
  }

  function chooseArea(id: Area) {
    if (areaId !== id) setDetail('');
    setAreaId(id);
    setStep(3);
  }

  return (
    <>
      <a
        ref={launcher}
        href="/contato#agendamento"
        onClick={openChat}
        aria-label="Abrir atendimento pelo WhatsApp"
        aria-haspopup="dialog"
        aria-controls="chat-atendimento"
        className="fixed right-[max(0.875rem,env(safe-area-inset-right))] bottom-[calc(var(--mobile-dock-height)+env(safe-area-inset-bottom)+0.875rem)] z-40 grid size-13 place-items-center rounded-full bg-[#087f47] text-white shadow-lg transition-colors hover:bg-[#066a3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087f47] lg:right-6 lg:bottom-6 lg:size-14"
      >
        <span aria-hidden="true" className="relative size-7">
          <MessageCircle className="absolute inset-0 size-7" />
          <Phone className="absolute top-2 left-2 size-3" />
        </span>
      </a>

      <dialog
        ref={dialog}
        id="chat-atendimento"
        aria-labelledby="chat-atendimento-titulo"
        onClose={() => launcher.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="fixed inset-auto bottom-[var(--chat-viewport-bottom,0px)] left-0 m-0 max-h-[calc(var(--chat-viewport-height,100dvh)-0.75rem)] w-full max-w-none overflow-hidden rounded-t-[1.75rem] bg-transparent p-0 text-brand-900 shadow-2xl backdrop:bg-brand-900/55 motion-safe:open:animate-[atendimento-entrar_180ms_ease-out] sm:bottom-[calc(var(--chat-viewport-bottom,0px)+1.5rem)] sm:left-auto sm:right-6 sm:max-h-[calc(var(--chat-viewport-height,100dvh)-2.25rem)] sm:w-104 sm:rounded-[1.75rem]"
      >
        <div className="flex h-[32rem] max-h-[inherit] flex-col bg-white">
          <header className="shrink-0 bg-brand-900 px-5 pb-4 pt-4 text-white sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-accent-300" aria-hidden="true">
                <PawPrint className="size-5" />
              </span>
              <h2 ref={title} id="chat-atendimento-titulo" tabIndex={-1} className="flex-1 font-serif text-xl leading-tight focus:outline-none sm:text-2xl">Fale com a PetPoint</h2>
              <button type="button" aria-label="Fechar atendimento" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white">
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div role="progressbar" aria-label="Progresso do atendimento" aria-valuemin={0} aria-valuemax={prompts.length} aria-valuenow={step + 1} className="flex flex-1 gap-1.5">
                {prompts.map((_, part) => <span key={part} aria-hidden="true" className={`h-1 flex-1 rounded-full ${part <= step ? 'bg-accent-400' : 'bg-white/20'}`} />)}
              </div>
              <span className="text-xs tabular-nums text-white/80" aria-hidden="true">{step + 1} de {prompts.length}</span>
            </div>
          </header>

          <form ref={form} onSubmit={advance} className="flex min-h-0 flex-1 flex-col">
            <div ref={conversation} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
              <div role="log" aria-label="Conversa com a PetPoint" className="grid gap-3">
                {prompts.slice(0, step + 1).map((prompt, index) => (
                  <div key={index} className="grid gap-2">
                    <p className="max-w-[90%] justify-self-start wrap-anywhere rounded-2xl rounded-tl-sm bg-brand-50 px-4 py-3 text-sm leading-relaxed">{prompt}</p>
                    {index < step && (
                      <p className="max-w-[85%] justify-self-end wrap-anywhere rounded-2xl rounded-tr-sm bg-brand-900 px-4 py-2.5 text-sm leading-relaxed text-white">{answers[index]}</p>
                    )}
                  </div>
                ))}
              </div>

              {step === 2 && (
                <div aria-label="Área de atendimento" className="grid gap-2">
                  {areaIds.map((id) => {
                    const { label, description, icon: Icon } = areas[id];
                    return (
                      <button key={id} type="button" data-chat-choice onClick={() => chooseArea(id)} className="flex min-h-14 items-center gap-3 rounded-xl border border-brand-200 px-3 py-2 text-left hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
                        <Icon aria-hidden="true" className="size-5 shrink-0 text-brand-700" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold">{label}</span>
                          <span className="block text-xs leading-snug text-brand-gray">{description}</span>
                        </span>
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-brand-700" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <footer className="grid shrink-0 gap-2 border-t border-brand-100 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-4">
              {step < 2 && (
                <input key={step} aria-label={step === 0 ? 'Seu nome' : 'Nome do pet'} placeholder={step === 0 ? 'Digite seu nome' : 'Digite o nome do pet'} value={step === 0 ? responsavel : pet} onChange={(event) => (step === 0 ? setResponsavel : setPet)(event.target.value)} autoComplete={step === 0 ? 'name' : 'off'} autoCapitalize="words" required maxLength={60} className={fieldStyle} />
              )}
              {step === 3 && (
                <textarea aria-label="Sua resposta" placeholder="Escreva aqui" value={detail} onChange={(event) => setDetail(event.target.value)} required rows={2} maxLength={500} className={`${fieldStyle} resize-none`} />
              )}
              <div className="flex items-center gap-3">
                {step > 0 && (
                  <button type="button" onClick={() => setStep(step - 1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-700">
                    <ArrowLeft aria-hidden="true" className="size-4" />Voltar
                  </button>
                )}
                {step !== 2 && (
                  <button type="submit" disabled={!canContinue} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-900 px-4 text-sm font-semibold text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:bg-brand-200 disabled:text-brand-700">
                    {step === 3 ? 'Continuar' : 'Responder'} <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                )}
              </div>
              {step === 3 && <p className="text-center text-xs text-brand-gray">Você envia a mensagem pela conversa no WhatsApp.</p>}
            </footer>
          </form>
        </div>
      </dialog>
    </>
  );
}
