import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ParallaxScroll } from "@/components/ui/parallax-scroll";
import { useCharacters, useCharacterFilters } from "@/modules/characters/hooks";
import { CharacterGrid, CharacterModal, FilterBar, SearchBar } from "@/modules/characters/components";
import { getPicsumUrl } from "@/modules/characters/lib/picsum";
import { Character } from "@/modules/characters/types";
import { useInView } from "src/hooks/useInView";

const GALLERY_COUNT = 18;

export default function CharactersPage() {
  const { characters, isLoading, isFetching, isError, refetch } = useCharacters();
  const {
    searchInput,
    updateSearch,
    species,
    updateSpecies,
    homeworld,
    updateHomeworld,
    film,
    updateFilm,
    filterOptions,
    hasActiveFilters,
    clearFilters,
    visibleCharacters,
    hasMore,
    loadMore,
  } = useCharacterFilters(characters);

  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectCharacter = (character: Character) => {
    setSelectedCharacter(character);
    setIsModalOpen(true);
  };

  const sentinelRef = useInView<HTMLDivElement>(loadMore, hasMore && !isLoading);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-medium">Characters</h1>
        <p className="text-sm text-muted-foreground">Browse the Star Wars universe.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <SearchBar value={searchInput} onChange={updateSearch} />
        <FilterBar
          species={species}
          homeworld={homeworld}
          film={film}
          options={filterOptions}
          onSpeciesChange={updateSpecies}
          onHomeworldChange={updateHomeworld}
          onFilmChange={updateFilm}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      </div>

      <CharacterGrid
        characters={visibleCharacters}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        onSelectCharacter={handleSelectCharacter}
        onRetry={refetch}
        onClearFilters={hasActiveFilters ? clearFilters : undefined}
      />

      {hasMore && (
        <div ref={sentinelRef} className="flex justify-center py-2">
          <Button variant="outline" onClick={loadMore}>
            <ChevronDownIcon className="size-4" />
            Load more characters
          </Button>
        </div>
      )}

      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-xl font-medium">Gallery</h2>
        <ParallaxScroll images={characters.slice(0, GALLERY_COUNT).map((character) => getPicsumUrl(character.id, 400))} />
      </section>

      <CharacterModal character={selectedCharacter} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
