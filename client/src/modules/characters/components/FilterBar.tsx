import { XIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ALL_FILTER } from "../hooks/useCharacterFilters";

type FilterBarProps = {
  species: string;
  homeworld: string;
  film: string;
  options: {
    species: string[];
    homeworld: string[];
    film: string[];
  };
  onSpeciesChange: (value: string) => void;
  onHomeworldChange: (value: string) => void;
  onFilmChange: (value: string) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
};

const FILTER_LABELS = {
  species: "Species",
  homeworld: "Homeworld",
  film: "Film",
};

export default function FilterBar({
  species,
  homeworld,
  film,
  options,
  onSpeciesChange,
  onHomeworldChange,
  onFilmChange,
  hasActiveFilters,
  onClearFilters,
}: FilterBarProps) {
  const activeChips = [
    species !== ALL_FILTER && { key: "species", label: species, onRemove: () => onSpeciesChange(ALL_FILTER) },
    homeworld !== ALL_FILTER && {
      key: "homeworld",
      label: homeworld,
      onRemove: () => onHomeworldChange(ALL_FILTER),
    },
    film !== ALL_FILTER && { key: "film", label: film, onRemove: () => onFilmChange(ALL_FILTER) },
  ].filter(Boolean) as { key: string; label: string; onRemove: () => void }[];

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <Select value={species} onValueChange={(value) => onSpeciesChange(value as string)}>
          <SelectTrigger aria-label="Filter by species" className="w-40">
            <SelectValue>{(value: string) => (value === ALL_FILTER ? FILTER_LABELS.species : value)}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_FILTER}>All species</SelectItem>
            {options.species.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={homeworld} onValueChange={(value) => onHomeworldChange(value as string)}>
          <SelectTrigger aria-label="Filter by homeworld" className="w-40">
            <SelectValue>{(value: string) => (value === ALL_FILTER ? FILTER_LABELS.homeworld : value)}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_FILTER}>All homeworlds</SelectItem>
            {options.homeworld.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={film} onValueChange={(value) => onFilmChange(value as string)}>
          <SelectTrigger aria-label="Filter by film" className="w-48">
            <SelectValue>{(value: string) => (value === ALL_FILTER ? FILTER_LABELS.film : value)}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_FILTER}>All films</SelectItem>
            {options.film.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            Reset filters
          </Button>
        )}
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Active filters">
          {activeChips.map((chip) => (
            <Badge key={chip.key} variant="outline" className="gap-1 pr-1">
              {chip.label}
              <button
                type="button"
                onClick={chip.onRemove}
                aria-label={`Remove ${chip.label} filter`}
                className="rounded-full p-0.5 hover:bg-muted">
                <XIcon />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
