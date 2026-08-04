"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

type CardData = {
  title: string;
  src: string;
};

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
    onCardClick,
  }: {
    card: CardData;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
    onCardClick?: (index: number) => void;
  }) => {
    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (!onCardClick) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onCardClick(index);
      }
    };

    return (
      <div
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(null)}
        onClick={onCardClick ? () => onCardClick(index) : undefined}
        onKeyDown={handleKeyDown}
        role={onCardClick ? "button" : undefined}
        tabIndex={onCardClick ? 0 : undefined}
        aria-label={onCardClick ? `View details for ${card.title}` : undefined}
        className={cn(
          "rounded-lg relative bg-muted overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out",
          onCardClick && "cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
        )}
      >
        <img
          src={card.src}
          alt={card.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }
);

Card.displayName = "Card";

export function FocusCards({
  cards,
  onCardClick,
}: {
  cards: CardData[];
  onCardClick?: (index: number) => void;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
          onCardClick={onCardClick}
        />
      ))}
    </div>
  );
}
