import { useCallback, useRef, useState } from 'react';

// Speaks text with Web Speech API. Silent no-op if the browser lacks support.
export function useSpeaker(locale: string) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [speaking, setSpeaking] = useState(false);
  const queueRef = useRef(false);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    queueRef.current = false;
  }, [supported]);

  const speak = useCallback(
    (text: string, lang?: string) => {
      if (!supported || !text) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang ?? locale;
      u.rate = 0.95;
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(u);
    },
    [locale, supported]
  );

  return { speak, stop, speaking, supported };
}

type SR = {
  new (): SpeechRecognitionLike;
};
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: unknown) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

// Voice search via SpeechRecognition (Chrome/Edge). Returns a listener that reports
// the final transcript; unsupported browsers get a flag.
export function useVoiceSearch(locale: string, onResult: (text: string) => void) {
  const getSR = (): SR | undefined => {
    const w = window as unknown as Record<string, unknown>;
    return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as SR | undefined;
  };
  const supported = typeof window !== 'undefined' && !!getSR();
  const [listening, setListening] = useState(false);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  const start = useCallback(() => {
    const SRClass = getSR();
    if (!SRClass) return;
    try {
      recRef.current?.stop();
    } catch {
      // ignore
    }
    const rec = new SRClass();
    rec.lang = locale;
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      const last = e.results[e.results.length - 1];
      const transcript = last?.[0]?.transcript ?? '';
      if (transcript) onResult(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  }, [locale, onResult]);

  const stop = useCallback(() => {
    try {
      recRef.current?.stop();
    } catch {
      // ignore
    }
    setListening(false);
  }, []);

  return { start, stop, listening, supported };
}
