"use client";

import { useEffect, useState } from "react";

const phrases = ["superpower.", "your future.", "new possibilities.", "real-world impact."];

export default function TypewriterText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleText, setVisibleText] = useState(phrases[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setVisibleText(phrases[0]);
      return;
    }

    const phrase = phrases[phraseIndex];
    const complete = visibleText === phrase;
    const empty = visibleText.length === 0;
    const delay = complete ? 1450 : empty ? 280 : deleting ? 38 : 78;

    const timer = window.setTimeout(() => {
      if (!deleting && complete) {
        setDeleting(true);
      } else if (deleting && empty) {
        setDeleting(false);
        setPhraseIndex((current) => (current + 1) % phrases.length);
      } else if (deleting) {
        setVisibleText((current) => current.slice(0, -1));
      } else {
        setVisibleText(phrase.slice(0, visibleText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, phraseIndex, visibleText]);

  return (
    <span aria-hidden="true" className="inline-flex min-h-[1em] items-baseline">
      <span>{visibleText}</span>
      <span className="ml-[.06em] inline-block h-[.78em] w-[.055em] translate-y-[.04em] animate-pulse bg-[#ef2634]" />
    </span>
  );
}
