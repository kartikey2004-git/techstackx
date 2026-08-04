import { Loader2Icon } from "lucide-react";

import CharacterCard from "./CharacterCard";
import CharacterCardSkeleton from "./CharacterCardSkeleton";
import CharacterEmptyState from "./CharacterEmptyState";
import CharacterErrorState from "./CharacterErrorState";
import { CHARACTERS_PAGE_SIZE } from "../lib/constants";
import { Character } from "../types";

type CharacterGridProps = {
  characters: Character[];
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  onSelectCharacter: (character: Character) => void;
  onRetry: () => void;
  onClearFilters?: () => void;
};

export default function CharacterGrid({
  characters,
  isLoading,
  isFetching,
  isError,
  onSelectCharacter,
  onRetry,
  onClearFilters,
}: CharacterGridProps) {
  if (isError) return <CharacterErrorState onRetry={onRetry} />;

  if (!isLoading && characters.length === 0) {
    return <CharacterEmptyState onClearFilters={onClearFilters} />;
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        role="status"
        aria-live="polite"
        className="flex h-5 items-center gap-1.5 text-sm text-muted-foreground">
        {!isLoading && isFetching && (
          <>
            <Loader2Icon className="size-3.5 animate-spin motion-reduce:animate-none" />
            Refreshing…
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {isLoading
          ? Array.from({ length: CHARACTERS_PAGE_SIZE }).map((_, index) => <CharacterCardSkeleton key={index} />)
          : characters.map((character) => (
              <CharacterCard key={character.url} character={character} onSelect={onSelectCharacter} />
            ))}
      </div>
    </div>
  );
}
