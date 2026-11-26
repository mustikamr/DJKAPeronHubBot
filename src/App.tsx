import { useEffect, useState } from 'react';
import { KNOWLEDGE_BASE } from './data/knowledgeBase.ts';
import { CatalogPanel } from './components/CatalogPanel.tsx';
import { ChatPanel } from './components/ChatPanel.tsx';
import { GuardrailsView } from './components/GuardrailsView.tsx';
import { Header, type ActiveView } from './components/Header.tsx';
import type {
  ChatTurn,
  KnowledgeServiceRecord,
  StructuredAgentResponse,
} from './types/peronhub.ts';

function formatClockTime(): string {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('chat');
  const [services, setServices] = useState<KnowledgeServiceRecord[]>(KNOWLEDGE_BASE);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [clarificationCount, setClarificationCount] = useState(0);
  const [lastSubmittedQuestion, setLastSubmittedQuestion] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/services')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { services?: KnowledgeServiceRecord[] } | null) => {
        if (!cancelled && data?.services && Array.isArray(data.services)) {
          setServices(data.services);
        }
      })
      .catch(() => {
        // Fallback already populated from bundled simulation data
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmitQuestion = async (overrideQuestion?: string) => {
    const question = (overrideQuestion ?? inputValue).trim();
    if (!question || isLoading) return;

    const userTurn: ChatTurn = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: question,
      timestamp: formatClockTime(),
    };

    const nextHistory = messages
      .filter((m) => !m.isError)
      .map((m) => ({
        role: m.role,
        text: m.structured ? m.structured.main_answer : m.text,
      }));

    if (!overrideQuestion) {
      setInputValue('');
    }
    setLastSubmittedQuestion(question);
    setMessages((prev) => [...prev, userTurn]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          history: nextHistory,
          clarificationCount,
        }),
      });

      const payload = (await res.json()) as {
        response?: StructuredAgentResponse;
        error?: string;
      };

      if (!res.ok || !payload.response) {
        throw new Error(
          payload.error ??
            'Terjadi gangguan saat menghubungi layanan AI PERONHUB BOT.',
        );
      }

      const structured = payload.response;
      setClarificationCount(
        structured.needs_clarification
          ? (structured.clarification_count ?? clarificationCount + 1)
          : 0,
      );

      const botTurn: ChatTurn = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: structured.main_answer,
        timestamp: formatClockTime(),
        structured,
      };
      setMessages((prev) => [...prev, botTurn]);
    } catch (err) {
      const errMsg =
        err instanceof Error
          ? err.message
          : 'Layanan AI sementara tidak dapat memproses pertanyaan Anda.';
      const errTurn: ChatTurn = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        text: errMsg,
        timestamp: formatClockTime(),
        isError: true,
      };
      setMessages((prev) => [...prev, errTurn]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewConversation = () => {
    setMessages([]);
    setInputValue('');
    setClarificationCount(0);
    setLastSubmittedQuestion(null);
    setActiveView('chat');
  };

  const handleInspectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setActiveView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAboutService = (service: KnowledgeServiceRecord) => {
    setInputValue(
      `Apa saja persyaratan dokumen, alur, dan estimasi waktu untuk layanan "${service.service_name}"?`,
    );
    setActiveView('chat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryLast = () => {
    if (lastSubmittedQuestion && !isLoading) {
      handleSubmitQuestion(lastSubmittedQuestion);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header
        activeView={activeView}
        onSelectView={setActiveView}
        onNewConversation={handleNewConversation}
        hasMessages={messages.length > 0 || inputValue.trim().length > 0}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-3.5 py-4 sm:px-6 sm:py-6">
        {activeView === 'chat' && (
          <div className="mx-auto max-w-4xl">
            <ChatPanel
              messages={messages}
              inputValue={inputValue}
              onInputChange={setInputValue}
              onSubmitQuestion={handleSubmitQuestion}
              onSelectStarterPrompt={(prompt) => setInputValue(prompt)}
              onInspectService={handleInspectService}
              isLoading={isLoading}
              onRetryLast={handleRetryLast}
            />
          </div>
        )}

        {activeView === 'catalog' && (
          <CatalogPanel
            services={services}
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            onAskAboutService={handleAskAboutService}
          />
        )}

        {activeView === 'guardrails' && <GuardrailsView />}
      </main>
    </div>
  );
}
