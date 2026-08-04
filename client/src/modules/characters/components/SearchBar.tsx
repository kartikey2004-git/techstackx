"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SearchIcon, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const PLACEHOLDERS = ["Search for Luke Skywalker…", "Search for Leia…", "Search by name…", "Try \"Vader\"…"];

type Particle = { x: number; y: number; r: number; color: string };

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

/**
 * Combines placeholders-and-vanish-input's cycling placeholder + canvas
 * dissolve with a bordered, icon-led shell in the gooey-input family's
 * pill style. Gooey-input's own SVG blob filter is built for morphing two
 * shapes together (its collapsed-icon/expanded-pill transition) — applied
 * to a plain always-visible input it just blurs the border and icon into
 * near-invisibility, so it's intentionally left out here.
 */
export default function SearchBar({ value, onChange }: SearchBarProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isVanishing, setIsVanishing] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    if (value) return;
    const interval = setInterval(() => setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length), 3000);
    return () => clearInterval(interval);
  }, [value]);

  const drawParticles = useCallback(() => {
    const input = inputRef.current;
    const canvas = canvasRef.current;
    if (!input || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 800;
    ctx.clearRect(0, 0, 800, 800);
    const styles = getComputedStyle(input);
    const fontSize = parseFloat(styles.fontSize);
    ctx.font = `${fontSize * 2}px ${styles.fontFamily}`;
    ctx.fillStyle = "#FFF";
    ctx.fillText(value, 16, 40);

    const { data } = ctx.getImageData(0, 0, 800, 800);
    const particles: Particle[] = [];
    for (let y = 0; y < 800; y++) {
      const rowOffset = 4 * y * 800;
      for (let x = 0; x < 800; x++) {
        const i = rowOffset + 4 * x;
        if (data[i] !== 0 || data[i + 1] !== 0 || data[i + 2] !== 0) {
          particles.push({ x, y, r: 1, color: `rgba(${data[i]}, ${data[i + 1]}, ${data[i + 2]}, ${data[i + 3]})` });
        }
      }
    }
    particlesRef.current = particles;
  }, [value]);

  const animateVanish = useCallback(() => {
    const maxX = particlesRef.current.reduce((prev, particle) => Math.max(prev, particle.x), 0);

    const step = (pos: number) => {
      requestAnimationFrame(() => {
        const next: Particle[] = [];
        for (const particle of particlesRef.current) {
          if (particle.x < pos) {
            next.push(particle);
            continue;
          }
          if (particle.r <= 0) continue;
          particle.x += Math.random() > 0.5 ? 1 : -1;
          particle.y += Math.random() > 0.5 ? 1 : -1;
          particle.r -= 0.05 * Math.random();
          next.push(particle);
        }
        particlesRef.current = next;

        const ctx = canvasRef.current?.getContext("2d");
        if (ctx) {
          ctx.clearRect(pos - 8, 0, 800, 800);
          for (const particle of particlesRef.current) {
            if (particle.x <= pos) continue;
            ctx.beginPath();
            ctx.rect(particle.x, particle.y, particle.r, particle.r);
            ctx.fillStyle = particle.color;
            ctx.strokeStyle = particle.color;
            ctx.stroke();
          }
        }

        if (particlesRef.current.length > 0) {
          step(pos - 8);
        } else {
          setIsVanishing(false);
          onChange("");
        }
      });
    };

    step(maxX);
  }, [onChange]);

  const handleVanish = useCallback(() => {
    if (!value || isVanishing) return;
    setIsVanishing(true);
    drawParticles();
    requestAnimationFrame(() => animateVanish());
  }, [value, isVanishing, drawParticles, animateVanish]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (isVanishing) return;
    onChange(event.target.value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleVanish();
    } else if (event.key === "Escape") {
      inputRef.current?.blur();
    }
  };

  return (
    <div className="relative flex h-10 w-full items-center sm:max-w-xs">
      <div
        className={cn(
          "flex h-10 w-full items-center gap-2 rounded-full border border-border bg-background px-3 transition-shadow",
          isFocused && "ring-2 ring-ring"
        )}>
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoComplete="off"
          aria-label="Search characters"
          className={cn(
            "h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none",
            isVanishing && "text-transparent"
          )}
        />
        {value && !isVanishing && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onChange("")}
            className="rounded-full p-0.5 text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
            <XIcon className="size-3.5" />
          </button>
        )}
      </div>

      {!value && (
        <div className="pointer-events-none absolute inset-y-0 left-9 flex items-center overflow-hidden pr-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={placeholderIndex}
              initial={{ y: 6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -6, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="truncate text-sm text-muted-foreground">
              {PLACEHOLDERS[placeholderIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      )}

      {/* Renders the dissolve-particle animation on top of the (now transparent) input text. */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1/2 left-9 origin-top-left -translate-y-1/2 scale-50 invert filter dark:invert-0",
          isVanishing ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}
