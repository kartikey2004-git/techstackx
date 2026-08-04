import { useState } from "react";

import { useCharacters, useCharacterFilters } from "@/modules/characters/hooks";
import { CharacterGrid, CharacterModal, FilterBar, Pagination, SearchBar } from "@/modules/characters/components";
import { Character } from "@/modules/characters/types";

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
    page,
    setPage,
    pageCount,
    paginatedCharacters,
  } = useCharacterFilters(characters);

  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectCharacter = (character: Character) => {
    setSelectedCharacter(character);
    setIsModalOpen(true);
  };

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
        characters={paginatedCharacters}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        onSelectCharacter={handleSelectCharacter}
        onRetry={refetch}
        onClearFilters={hasActiveFilters ? clearFilters : undefined}
      />

      <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />

      <CharacterModal character={selectedCharacter} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
