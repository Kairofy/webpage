import { useState, useEffect } from "react";
import { useDashboard } from "../hooks/useDashboard";

const PHRASES = [
  "¿A dónde vamos hoy?",
  "Planea tu próxima aventura.",
  "Tu guía de viajes 24/7.",
  "Valentina",
  "Juliana"
];

export default function TypewriterHeading() {
  const { data } = useDashboard();
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIndex];

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setText(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setPhraseIndex((p) => (p + 1) % PHRASES.length);
        }
      }
    }, deleting ? 40 : 70);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, phraseIndex]);

  return (
    <div className="py-8">
      <p className="text-xs uppercase tracking-widest text-dashboard-text-main/55 mb-2">
        Bienvenido de vuelta, <span className="text-dashboard-primary font-bold">{data?.nickname || 'Viajero'}</span>
      </p>
      <div className="flex items-center gap-1 min-h-[44px]">
        <span className="font-display text-3xl font-medium text-dashboard-text-main sm:text-4xl">
          {text}
        </span>
        <span className="inline-block w-[2px] h-8 bg-dashboard-primary animate-blink" />
      </div>
    </div>
  );
}
