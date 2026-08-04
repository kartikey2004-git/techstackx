import { useMemo } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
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

const COLUMN_COUNT = 3;
const COLUMN_OFFSETS = [-60, 60, -60];

function splitIntoColumns(characters: Character[]) {
  const columns: Character[][] = Array.from({ length: COLUMN_COUNT }, () => []);
  characters.forEach((character, index) => columns[index % COLUMN_COUNT].push(character));
  return columns;
}

export default function CharacterGrid({
  characters,
  isLoading,
  isFetching,
  isError,
  onSelectCharacter,
  onRetry,
  onClearFilters,
}: CharacterGridProps) {
  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, { damping: 25, stiffness: 120 });

  // Rules of hooks are respected: this always calls useTransform exactly
  // COLUMN_OFFSETS.length times, in the same order, every render.
  const columnTranslateY = COLUMN_OFFSETS.map((offset) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useTransform(smoothScrollProgress, [0, 1], [0, offset])
  );

  const columns = useMemo(() => splitIntoColumns(characters), [characters]);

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

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: CHARACTERS_PAGE_SIZE }).map((_, index) => (
            <CharacterCardSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {columns.map((column, columnIndex) => (
            <motion.div
              key={columnIndex}
              style={{ y: columnTranslateY[columnIndex] }}
              className="flex flex-col gap-4 motion-reduce:translate-y-0">
              {column.map((character) => (
                <CharacterCard key={character.url} character={character} onSelect={onSelectCharacter} />
              ))}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
