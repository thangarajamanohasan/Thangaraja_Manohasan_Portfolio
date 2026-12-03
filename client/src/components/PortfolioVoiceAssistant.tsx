import {
  FormEvent,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { getPortfolioAnswer } from "./portfolioKnowledge";
import {
  Bot,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Send,
  X,
  Minimize2,
  LoaderCircle,
} from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type SpeechRecognitionResultEvent = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
};

const WELCOME_MESSAGE =
  "Hey, welcome to Mano's portfolio! I'm Mano's AI assistant. Feel free to ask me anything about his skills, projects, experience, education, or services. I'll help you out.";

const QUICK_QUESTIONS = [
  "Who is Mano?",
  "Tell me about his projects",
  "What technologies does he use?",
];

export default function PortfolioVoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceError, setVoiceError] = useState("");
  const [showThanksSparkle, setShowThanksSparkle] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  // A ref prevents delayed async responses from speaking after the assistant closes.
  const assistantOpenRef = useRef(false);
  const welcomeTimeoutRef = useRef<number | null>(null);
  const sparkleTimeoutRef = useRef<number | null>(null);
  const [sparkleBurstId, setSparkleBurstId] = useState(0);

  const speak = (text: string) => {
    if (
      !assistantOpenRef.current ||
      !voiceEnabled ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const availableVoices = window.speechSynthesis.getVoices();
    const englishVoices = availableVoices.filter((voice) =>
      /^en([_-]|$)/i.test(voice.lang),
    );

    // Prefer Sri Lankan English, then female South Asian English,
    // followed by a natural female English voice where available.
    const voicePreferenceGroups = [
      (voice: SpeechSynthesisVoice) => /^en[-_]LK$/i.test(voice.lang),
      (voice: SpeechSynthesisVoice) =>
        /^en[-_]IN$/i.test(voice.lang) &&
        /neerja|aditi|heera|priya|female/i.test(voice.name),
      (voice: SpeechSynthesisVoice) =>
        /aria|jenny|sonia|libby|natasha|samantha|zira|female/i.test(
          voice.name,
        ),
      (voice: SpeechSynthesisVoice) =>
        /^en[-_](GB|AU|US)$/i.test(voice.lang) &&
        /female|aria|jenny|sonia|libby|natasha|samantha|zira/i.test(
          voice.name,
        ),
    ];

    let selectedVoice: SpeechSynthesisVoice | undefined;
    for (const preference of voicePreferenceGroups) {
      selectedVoice = englishVoices.find(preference);
      if (selectedVoice) break;
    }

    selectedVoice ??=
      englishVoices.find((voice) => /^en[-_]IN$/i.test(voice.lang)) ??
      englishVoices.find((voice) => /^en[-_]GB$/i.test(voice.lang)) ??
      englishVoices.find((voice) => /^en[-_]US$/i.test(voice.lang)) ??
      englishVoices[0];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    } else {
      utterance.lang = "en-LK";
    }

    utterance.rate = 0.92;
    utterance.pitch = 1.08;
    utterance.volume = 1;
    utterance.onstart = () => {
      if (assistantOpenRef.current) setIsSpeaking(true);
    };
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    return () => {
      assistantOpenRef.current = false;
      if (welcomeTimeoutRef.current !== null) window.clearTimeout(welcomeTimeoutRef.current);
      if (sparkleTimeoutRef.current !== null) window.clearTimeout(sparkleTimeoutRef.current);
      recognitionRef.current?.stop?.();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const openAssistant = () => {
    assistantOpenRef.current = true;
    setIsOpen(true);

    // Speak the welcome message only once per browser tab session.
    // sessionStorage also prevents it repeating if this component remounts.
    const welcomeAlreadyPlayed =
      window.sessionStorage.getItem("mano-ai-welcome-played") === "true";

    if (!welcomeAlreadyPlayed) {
      window.sessionStorage.setItem("mano-ai-welcome-played", "true");
      welcomeTimeoutRef.current = window.setTimeout(() => {
        if (assistantOpenRef.current) speak(WELCOME_MESSAGE);
      }, 500);
    }
  };

  const closeAssistant = () => {
    // Disable speech first so pending callbacks cannot start another utterance.
    assistantOpenRef.current = false;
    if (welcomeTimeoutRef.current !== null) {
      window.clearTimeout(welcomeTimeoutRef.current);
      welcomeTimeoutRef.current = null;
    }
    window.speechSynthesis?.cancel();
    recognitionRef.current?.stop?.();
    recognitionRef.current = null;
    setIsSpeaking(false);
    setIsListening(false);
    setIsOpen(false);
  };

  const startListening = () => {
    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setVoiceError(
        "Voice input is not supported in this browser. Please use Chrome or Edge, or type your question.",
      );
      return;
    }

    setVoiceError("");
    const recognition = new SpeechRecognitionAPI();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => {
      setIsListening(false);
      setVoiceError("I couldn't hear that clearly. Please try again.");
    };
    recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      // Ignore a late microphone result if the assistant was closed.
      if (!assistantOpenRef.current) return;
      const transcript = event.results[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setInput(transcript);
        void sendMessage(transcript);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const sendMessage = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || isLoading || !assistantOpenRef.current) return;

    setMessages((current) => [...current, { role: "user", content: trimmed }]);

    // Trigger a fresh sparkle burst whenever the visitor says thanks.
    const isThankYouMessage =
      /\b(?:thank\s*you|thanks?|thx)\b/i.test(trimmed);

    if (isThankYouMessage) {
      setSparkleBurstId((current) => current + 1);
      setShowThanksSparkle(true);

      if (sparkleTimeoutRef.current !== null) {
        window.clearTimeout(sparkleTimeoutRef.current);
      }

      sparkleTimeoutRef.current = window.setTimeout(() => {
        setShowThanksSparkle(false);
        sparkleTimeoutRef.current = null;
      }, 1400);
    }

    setInput("");
    setVoiceError("");
    setIsLoading(true);

    try {
      const answer = getPortfolioAnswer(trimmed);
      await new Promise((resolve) => window.setTimeout(resolve, 350));

      // Still show the answer in chat, but only speak if the assistant remains open.
      setMessages((current) => [
        ...current,
        { role: "assistant", content: answer },
      ]);

      if (assistantOpenRef.current) {
        speak(answer);
      }
    } catch (error) {
      console.error("Portfolio assistant error:", error);
      if (assistantOpenRef.current) {
        setMessages((current) => [
          ...current,
          {
            role: "assistant",
            content: "Sorry, I couldn't process your question. Please try again.",
          },
        ]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const toggleVoice = () => {
    if (voiceEnabled) {
      setVoiceEnabled(false);
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    } else {
      setVoiceEnabled(true);
    }
  };

  const assistantUI = (
    <div
      id="mano-ai-assistant"
      className="pointer-events-none fixed z-[99999] flex flex-col items-end gap-3"
      style={{
        position: "fixed",
        right: "max(12px, env(safe-area-inset-right))",
        bottom: "max(12px, env(safe-area-inset-bottom))",
        maxWidth: "calc(100vw - 24px)",
        isolation: "isolate",
      }}
    >
      {isOpen && (
        <section
          aria-label="Mano AI voice assistant"
          className="pointer-events-auto relative flex h-[min(590px,calc(100dvh-96px))] max-h-[calc(100dvh-24px)] w-[min(390px,calc(100vw-24px))] max-w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <header className="flex shrink-0 items-center justify-between bg-gradient-to-r from-blue-700 to-indigo-600 px-3 py-3 text-white sm:px-4 sm:py-3.5">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 sm:h-10 sm:w-10">
                <Bot className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">Mano AI Assistant</p>
                <p className="flex items-center gap-1.5 text-[11px] text-blue-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {isListening
                    ? "Listening..."
                    : isSpeaking
                      ? "Speaking..."
                      : isLoading
                        ? "Thinking..."
                        : "Ask me about Mano"}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-0.5">
              <button
                type="button"
                onClick={toggleVoice}
                aria-label={voiceEnabled ? "Mute voice" : "Enable voice"}
                title={voiceEnabled ? "Mute voice" : "Enable voice"}
                className="rounded-lg p-2 transition hover:bg-white/15"
              >
                {voiceEnabled ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={closeAssistant}
                aria-label="Minimize assistant"
                className="rounded-lg p-2 transition hover:bg-white/15"
              >
                <Minimize2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={closeAssistant}
                aria-label="Close assistant"
                className="rounded-lg p-2 transition hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <style>{`
            @keyframes manoSparkleBurst {
              0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(.15) rotate(0deg);
              }
              15% { opacity: 1; }
              100% {
                opacity: 0;
                transform:
                  translate(calc(-50% + var(--spark-x)), calc(-50% + var(--spark-y)))
                  scale(1.5) rotate(140deg);
              }
            }
            .mano-thanks-sparkle {
              position: absolute;
              left: 50%;
              top: 50%;
              display: block;
              color: #f59e0b;
              pointer-events: none;
              animation: manoSparkleBurst 1.25s cubic-bezier(.15,.7,.25,1) forwards;
              filter: drop-shadow(0 0 8px rgba(250, 204, 21, .85));
              will-change: transform, opacity;
            }
          `}</style>

          {showThanksSparkle && (
            <div
              key={sparkleBurstId}
              className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
              aria-hidden="true"
            >
              {[
                ["-125px", "-85px"], ["-75px", "-135px"], ["0px", "-155px"],
                ["80px", "-130px"], ["135px", "-70px"], ["145px", "5px"],
                ["95px", "95px"], ["25px", "125px"], ["-55px", "105px"],
                ["-130px", "45px"], ["-155px", "-25px"], ["-25px", "-65px"],
                ["-95px", "5px"], ["55px", "-35px"], ["45px", "65px"],
                ["-35px", "-115px"],
              ].map(([x, y], index) => (
                <span
                  key={`${x}-${y}`}
                  className="mano-thanks-sparkle"
                  style={{
                    ["--spark-x" as any]: x,
                    ["--spark-y" as any]: y,
                    animationDelay: `${(index % 4) * 45}ms`,
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width={index % 3 === 0 ? 27 : index % 2 === 0 ? 19 : 14}
                    height={index % 3 === 0 ? 27 : index % 2 === 0 ? 19 : 14}
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 1.8 14.4 9.6 22.2 12l-7.8 2.4L12 22.2l-2.4-7.8L1.8 12l7.8-2.4L12 1.8Z" />
                  </svg>
                </span>
              ))}
            </div>
          )}

          <div className="shrink-0 border-b border-slate-100 bg-blue-50/70 px-3 py-2.5 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 sm:px-4">
            Voice-enabled portfolio guide
          </div>

          <div
            className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-slate-50/80 p-3 dark:bg-slate-950/50 sm:p-4"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${message.role === "user"
                      ? "rounded-br-md bg-blue-600 text-white"
                      : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    }`}
                >
                  {message.content}
                  {message.role === "assistant" && index !== 0 && (
                    <button
                      type="button"
                      onClick={() => speak(message.content)}
                      aria-label="Read this answer aloud"
                      className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-300"
                    >
                      <Volume2 className="h-3 w-3" />
                      Listen
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3.5 py-3 text-xs text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <LoaderCircle className="h-4 w-4 animate-spin text-blue-600" />
                  Mano's assistant is thinking...
                </div>
              </div>
            )}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-[11px] font-medium text-blue-700 transition hover:border-blue-400 hover:bg-blue-50 dark:border-blue-900 dark:bg-slate-800 dark:text-blue-300 dark:hover:bg-slate-700"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {voiceError && (
            <p className="shrink-0 border-t border-amber-100 bg-amber-50 px-4 py-2 text-[11px] text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              {voiceError}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900 sm:p-3"
          >
            <button
              type="button"
              onClick={
                isListening
                  ? () => recognitionRef.current?.stop?.()
                  : startListening
              }
              disabled={isLoading}
              aria-label={isListening ? "Stop listening" : "Ask using voice"}
              title={isListening ? "Stop listening" : "Ask using voice"}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${isListening
                  ? "animate-pulse bg-rose-100 text-rose-600 dark:bg-rose-950"
                  : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
            >
              {isListening ? (
                <MicOff className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </button>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Ask something about Mano..."
              aria-label="Type your question"
              maxLength={1000}
              className="h-10 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-blue-900"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          <p className="shrink-0 bg-white px-3 pb-2 text-center text-[9px] text-slate-400 dark:bg-slate-900">
            AI-generated answers may occasionally be inaccurate.
          </p>
        </section>
      )}

      {!isOpen && (
        <>
          <style>{`
            @keyframes manoRobotFloat {
              0%, 100% { transform: translateY(0) rotate(-1deg); }
              50% { transform: translateY(-8px) rotate(1deg); }
            }
            @keyframes manoTextIn {
              0%, 100% { opacity: .82; transform: translateX(5px); }
              50% { opacity: 1; transform: translateX(0); }
            }
            @keyframes manoTextGlow {
              0%, 100% { box-shadow: 0 8px 24px rgba(37, 99, 235, .12); }
              50% { box-shadow: 0 8px 28px rgba(37, 99, 235, .25); }
            }
            .mano-robot-float { animation: manoRobotFloat 2.8s ease-in-out infinite; }
            .mano-launcher-text {
              animation: manoTextIn 2.8s ease-in-out infinite,
                         manoTextGlow 2.8s ease-in-out infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .mano-robot-float, .mano-launcher-text { animation: none !important; }
            }
          `}</style>

          <div className="pointer-events-auto flex max-w-full items-center justify-end gap-1 sm:gap-2.5">
            <button
              type="button"
              onClick={openAssistant}
              aria-label="Open Mano AI voice assistant"
              className="mano-launcher-text group relative max-w-[min(190px,calc(100vw-105px))] rounded-2xl rounded-br-md border border-blue-100 bg-white px-2.5 py-2 text-left shadow-lg transition duration-300 hover:-translate-y-1 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 sm:max-w-[220px] sm:px-3.5 sm:py-2.5"
            >
              <span className="block text-[9px] font-medium uppercase tracking-[0.12em] text-blue-500 dark:text-blue-300 sm:text-[10px]">
                Need help?
              </span>
              <span className="block whitespace-nowrap text-[11px] font-extrabold text-slate-800 dark:text-white sm:text-[13px]">
                Talk to Mano's AI
              </span>
              <span className="absolute -right-1.5 bottom-2 h-3 w-3 rotate-45 border-r border-b border-blue-100 bg-white dark:border-slate-700 dark:bg-slate-900" />
            </button>

            <button
              type="button"
              onClick={openAssistant}
              aria-label="Open Mano AI voice assistant"
              title="Talk to Mano's AI"
              className="group relative flex h-[88px] w-[66px] shrink-0 items-end justify-center rounded-2xl transition duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300/60 sm:h-[116px] sm:w-[88px] md:h-[132px] md:w-[100px]"
            >
              <span className="mano-robot-float relative block h-full w-full">
                <img
                  src="/robot-assistant.webp"
                  alt="Mano's friendly blue and white robot assistant"
                  className="h-full w-full object-contain drop-shadow-[0_8px_12px_rgba(37,99,235,0.25)]"
                  draggable={false}
                />
              </span>
            </button>
          </div>
        </>
      )}
    </div>
  );

  // Portal keeps the assistant fixed to the viewport, outside transformed or clipped ancestors.
  return typeof document !== "undefined"
    ? createPortal(assistantUI, document.body)
    : null;
}
