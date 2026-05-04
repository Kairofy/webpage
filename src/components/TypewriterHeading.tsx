import { useState, useEffect } from "react";

type TypewriterHeadingProps = {
  phrases: string[];
  className?: string;
  fontClass?: string;
  loop?: boolean;
}

export default function TypewriterHeading({ 
  phrases, 
  className = "", 
  fontClass = "font-body text-3xl font-semibold tracking-tight", 
  loop = true 
}: TypewriterHeadingProps) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (isDone && !loop) return;

    const current = phrases[phraseIndex];

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
        
        if (charIndex + 1 === current.length) {
          if (!loop && phraseIndex === phrases.length - 1) {
            setIsDone(true);
            return;
          }
          setTimeout(() => setDeleting(true), 2500);
        }
      } else {
        setText(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
        
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setPhraseIndex((p) => (p + 1) % phrases.length);
        }
      }
    }, deleting ? 30 : 60);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, phraseIndex, phrases, loop, isDone]);

  return (
    <div className={`flex items-center justify-center gap-1 min-h-[50px] ${className}`}>
      <span className={`${fontClass} text-dashboard-text-main sm:text-4xl md:text-5xl text-center`}>
        {text}
      </span>
      {!isDone && (
        <span className="inline-block w-[3px] h-10 bg-dashboard-primary animate-blink" />
      )}
    </div>
  );
}
