"use client";

/**
 * RandomLetterSwap
 *
 * On hover, each character in the label cycles through random letters
 * before resolving back to its original character — creating a premium
 * decoding/scrambling effect.
 *
 * Props mirror the demo component exactly:
 *   label           — the string to animate
 *   staggerDuration — delay between each character's animation (seconds)
 *   transition      — framer-motion transition for each character
 *   className       — class string applied to the root span
 */

import React, { useState, useRef, useCallback, useEffect } from "react";
import { motion, type Transition } from "framer-motion";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function randomChar() {
  return CHARSET[Math.floor(Math.random() * CHARSET.length)];
}

export interface RandomLetterSwapProps {
  label: string;
  className?: string;
  staggerDuration?: number;
  /** Framer-motion transition object passed to each animated character */
  transition?: Transition;
}

export const RandomLetterSwap: React.FC<RandomLetterSwapProps> = ({
  label,
  className,
  staggerDuration = 0.03,
  transition = { duration: 0.5, type: "spring" },
}) => {
  // displayChars holds what's rendered for each position
  const [displayChars, setDisplayChars] = useState<string[]>(
    label.toUpperCase().split("")
  );
  const [isHovered, setIsHovered] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const chars = label.toUpperCase().split("");

  const clearAll = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const scramble = useCallback(() => {
    clearAll();

    chars.forEach((finalChar, i) => {
      // Skip spaces
      if (finalChar === " ") return;

      const delay = i * staggerDuration * 1000;
      const scrambleDuration = 320; // ms to scramble before settling
      const tickInterval = 40;      // ms between random letter ticks

      // Start scrambling this character after stagger delay
      const startTimer = setTimeout(() => {
        let elapsed = 0;
        const ticker = setInterval(() => {
          elapsed += tickInterval;
          setDisplayChars((prev) => {
            const next = [...prev];
            next[i] = elapsed < scrambleDuration ? randomChar() : finalChar;
            return next;
          });
          if (elapsed >= scrambleDuration) {
            clearInterval(ticker);
          }
        }, tickInterval);
        timersRef.current.push(
          setTimeout(() => clearInterval(ticker), scrambleDuration + tickInterval)
        );
      }, delay);

      timersRef.current.push(startTimer);
    });
  }, [chars, staggerDuration, clearAll]);

  const reset = useCallback(() => {
    clearAll();
    setDisplayChars(chars);
  }, [chars, clearAll]);

  // Keep displayChars in sync if label prop changes
  useEffect(() => {
    if (!isHovered) {
      setDisplayChars(label.toUpperCase().split(""));
    }
  }, [label, isHovered]);

  useEffect(() => {
    return clearAll; // cleanup on unmount
  }, [clearAll]);

  return (
    <span
      className={`inline-flex items-center select-none cursor-pointer ${className ?? ""}`}
      onMouseEnter={() => {
        setIsHovered(true);
        scramble();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        reset();
      }}
      aria-label={label}
    >
      {displayChars.map((ch, i) =>
        ch === " " ? (
          <span key={i} className="inline-block w-[0.3em]" aria-hidden="true" />
        ) : (
          <motion.span
            key={`${i}`}
            className="inline-block tabular-nums"
            animate={{ opacity: 1 }}
            transition={transition}
            aria-hidden={i > 0}
          >
            {ch}
          </motion.span>
        )
      )}
    </span>
  );
};

export default RandomLetterSwap;
