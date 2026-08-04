import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getPicsumUrl } from "../lib/picsum";
import { getSpeciesColorClasses } from "../lib/speciesColor";
import { Character } from "../types";

type CharacterCardProps = {
  character: Character;
  onSelect: (character: Character) => void;
};

export default function CharacterCard({ character, onSelect }: CharacterCardProps) {
  const speciesColor = getSpeciesColorClasses(character.speciesName);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(character);
    }
  };

  return (
    <Card
      role="button"
      tabIndex={0}
      aria-label={`View details for ${character.name}`}
      onClick={() => onSelect(character)}
      onKeyDown={handleKeyDown}
      className={cn(
        "cursor-pointer p-0 ring-1 transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100",
        speciesColor.ring
      )}>
      <img
        src={getPicsumUrl(character.id, 480)}
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-square w-full bg-muted object-cover transition-transform duration-300 group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
      />
      <CardContent className="flex flex-col gap-2">
        <CardTitle className="truncate">{character.name}</CardTitle>
        <Badge className={speciesColor.badge}>{character.speciesName}</Badge>
      </CardContent>
    </Card>
  );
}
