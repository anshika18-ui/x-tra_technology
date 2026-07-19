"use client";

import React, { useState, useEffect, useRef } from "react";

interface DecryptTextProps {
  phrases: string[];
  intervalDuration?: number; // Duration per phrase in ms (default: 4000ms)
  scrambleSpeed?: number;    // Character update speed in ms (default: 30ms)
  scrambleDuration?: number; // Total scramble animation duration in ms (default: 1000ms)
  className?: string;
}

// Controlled scramble character set omitting ultra-wide characters (W, M) to prevent line-wrapping overflow
const SCRAMBLE_CHARS = "ABCDEFGHJKLNPQRSTUVXYZ";

export default function DecryptText({
  phrases,
  intervalDuration = 4000,
  scrambleSpeed = 30,
  scrambleDuration = 1000,
  className = "",
}: DecryptTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const scrambleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const currentPhrase = phrases[phraseIndex] || "";

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;

    const targetText = phrases[phraseIndex] || "";
    const targetLength = targetText.length;
    const totalFrames = Math.max(1, Math.floor(scrambleDuration / scrambleSpeed));

    let frameCount = 0;

    const scrambleStep = () => {
      frameCount++;
      const progress = Math.min(1, frameCount / totalFrames);
      const revealedCount = Math.floor(progress * targetLength);

      const nextText = targetText
        .split("")
        .map((char, idx) => {
          // Keep spaces, hyphens, ampersands, and non-A-Z characters static/fixed in place
          if (!/[A-Z]/.test(char)) {
            return char;
          }
          // Sequential left-to-right resolution or completed state
          if (idx < revealedCount || progress >= 1) {
            return targetText[idx];
          }
          // Scramble through random uppercase A-Z characters
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      setDisplayText(nextText);

      if (progress < 1) {
        scrambleTimerRef.current = setTimeout(scrambleStep, scrambleSpeed);
      } else {
        setDisplayText(targetText);
      }
    };

    // Immediately start scramble for current target phrase
    scrambleStep();

    // Schedule next phrase rotation after intervalDuration
    const rotateTimer = setTimeout(() => {
      setPhraseIndex((prevIndex) => (prevIndex + 1) % phrases.length);
    }, intervalDuration);

    return () => {
      if (scrambleTimerRef.current) {
        clearTimeout(scrambleTimerRef.current);
      }
      clearTimeout(rotateTimer);
    };
  }, [phraseIndex, phrases, intervalDuration, scrambleSpeed, scrambleDuration]);

  return (
    <span
      className={`inline-block ${className}`}
      aria-live="polite"
      aria-label={currentPhrase}
    >
      <span className="inline-block">{displayText || currentPhrase}</span>
    </span>
  );
}
