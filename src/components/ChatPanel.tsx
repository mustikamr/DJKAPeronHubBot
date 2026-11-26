import { AlertCircle, ArrowUpRight, Bot, Info, Loader2, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { KNOWLEDGE_NOTICE, STARTER_PROMPTS } from '../data/knowledgeBase.ts';
import type { ChatTurn } from '../types/peronhub.ts';
import { ResponseCard } from './ResponseCard.tsx';

const BOT_AVATAR_URL = '/assets/aistudio/PeronHub_Bot_Railway_Assistant_d04e004c.png';

interface ChatPanelProps {
  messages: ChatTurn[];
  inputValue: string;
  onInputChange: (val: string) => void;
  onSubmitQuestion: (questionText?: string) => void;
  onSelectStarterPrompt: (prompt: string) => void;
  onInspectService: (serviceId: string) => void;
  isLoading: boolean;
  onRetryLast: () => void;
}

export function ChatPanel({
  messages,
  inputValue,
  onInputChange,
  onSubmitQuestion,
  onSelectStarterPrompt,
  onInspectService,
  isLoading,
  onRetryLast,
}: ChatPanelProps) {
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isLoading]);

  const handleChooseExample = (prompt: string) => {
    onSelectStarterPrompt(prompt);
    inputRef.current?.focus();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    onSubmitQuestion();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (inputValue.trim() && !isLoading) {
        onSubmitQuestion();
      }
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {/* Knowledge source banner */}
      <div className="flex items-start gap-2.5 border-b border-slate-200 bg-slate-50/90 px-4 py-3 text-xs text-slate-700 sm:px-6">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2C59]" aria-hidden="true" />
        <p className="leading-relaxed">{KNOWLEDGE_NOTICE}</p>
      </div>

      {/* Conversation thread or Empty State */}
      <div
        className={`flex-1 ${
          messages.length === 0
            ? ''
            : 'min-h-[380px] max-h-[calc(100dvh-285px)] overflow-y-auto px-4 py-5 sm:max-h-[calc(100dvh-265px)] sm:px-6'
        }`}
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <div>
            {/* Mascot & greeting intro */}
            <div className="bg-gradient-to-b from-blue-50/40 via-white to-white px-4 py-5 sm:px-8 sm:py-5">
              <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
                <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 sm:h-36 sm:w-36">
                  {avatarFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-xl bg-slate-50 text-[#0F2C59]">
                      <Bot className="h-12 w-12" aria-hidden="true" />
                      <span className="font-display text-xs font-bold tracking-tight">
                        PERONHUB BOT
                      </span>
                    </div>
                  ) : (
                    <img
                      src={BOT_AVATAR_URL}
                      alt="Ikon PERONHUB BOT"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <p className="font-display text-lg font-bold tracking-tight text-[#0F2C59] sm:text-xl">
                    🤖 Hai! Saya PERONHUB BOT.
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                    Senang bisa membantu Anda! Saya hadir sebagai teman digital untuk memudahkan Anda menemukan berbagai informasi dan layanan perkeretaapian.
                  </p>
                  <p className="text-sm font-semibold leading-relaxed text-slate-900 sm:text-[15px]">
                    Yuk, mulai percakapan! Apa yang ingin Anda ketahui{' '}
                    <span className="whitespace-nowrap">hari ini? 🚆</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Starter Prompts */}
            <div className="border-t border-slate-100 px-4 py-4 sm:px-8 sm:py-5">
              <div className="mx-auto max-w-3xl space-y-2.5">
                <h2 className="text-xs font-semibold text-slate-700">
                  Contoh Pertanyaan — Klik untuk memasukkan ke kolom percakapan
                </h2>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {STARTER_PROMPTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleChooseExample(item.prompt)}
                      className="group flex min-h-[44px] flex-col items-start justify-between gap-1 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition-colors hover:border-[#0F2C59] hover:bg-blue-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2C59] cursor-pointer"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#0F2C59]">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-[#0F2C59]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {item.prompt}
                      </p>
                      <span className="text-[11px] text-slate-400">{item.category}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {messages.map((turn) => (
              <div
                key={turn.id}
                className={
                  turn.role === 'user' ? 'flex justify-end' : 'flex justify-start'
                }
              >
                {turn.role === 'user' ? (
                  <div className="max-w-[88%] rounded-2xl bg-[#0F2C59] px-4 py-3 text-sm leading-relaxed text-white sm:max-w-[75%]">
                    <p className="whitespace-pre-line">{turn.text}</p>
                    <p className="mt-1.5 text-right font-mono text-[11px] text-blue-200 tabular-nums">
                      {turn.timestamp}
                    </p>
                  </div>
                ) : turn.isError ? (
                  <div className="w-full rounded-xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-950">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                        aria-hidden="true"
                      />
                      <div className="space-y-2.5">
                        <p className="font-semibold text-red-900">
                          Gagal Memproses Pertanyaan
                        </p>
                        <p className="leading-relaxed text-red-900/90">{turn.text}</p>
                        <button
                          type="button"
                          onClick={onRetryLast}
                          disabled={isLoading}
                          className="min-h-[38px] rounded-lg border border-red-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-900 transition-colors hover:bg-red-100 cursor-pointer"
                        >
                          Coba Kirim Ulang
                        </button>
                      </div>
                    </div>
                  </div>
                ) : turn.structured ? (
                  <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                    <ResponseCard
                      data={turn.structured}
                      onSelectClarification={(option) =>
                        onSubmitQuestion(`Saya memilih kategori: ${option}`)
                      }
                      onInspectService={onInspectService}
                    />
                    <p className="mt-3 text-right font-mono text-[11px] text-slate-400 tabular-nums">
                      {turn.timestamp}
                    </p>
                  </div>
                ) : null}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700">
                <Loader2 className="h-4 w-4 animate-spin text-[#0F2C59]" aria-hidden="true" />
                <span>
                  Menelusuri basis pengetahuan tervalidasi dan menyusun jawaban...
                </span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input form (FR-01) */}
      <form
        onSubmit={handleFormSubmit}
        className="border-t border-slate-200 bg-slate-50/80 p-4 sm:px-6"
      >
        <label htmlFor="question-input" className="sr-only">
          Ajukan pertanyaan layanan PERON HUB
        </label>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
          <div className="flex-1">
            <textarea
              ref={inputRef}
              id="question-input"
              rows={2}
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Tulis pertanyaan Anda tentang layanan PERON HUB (mis. modul layanan, persyaratan dokumen, atau estimasi waktu)..."
              disabled={isLoading}
              className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#0F2C59] focus:outline-none focus:ring-2 focus:ring-[#0F2C59]/15 disabled:bg-slate-100 sm:text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2C59] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2C59] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 whitespace-nowrap shrink-0 sm:w-auto cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{isLoading ? 'Memproses...' : 'Kirim Pertanyaan'}</span>
          </button>
        </div>
        <p className="mt-2 text-[11px] text-slate-500">
          Tekan Enter untuk mengirim pertanyaan, atau Shift + Enter untuk baris baru.
        </p>
      </form>
    </div>
  );
}
