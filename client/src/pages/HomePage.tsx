import { useState } from "react";
import { ArrowRightIcon, FilmIcon, GlobeIcon, SparklesIcon, UsersIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCharacters, useFilmsQuery, usePlanetsQuery, useSpeciesQuery } from "@/modules/characters/hooks";
import {
  CharacterCard,
  CharacterCardSkeleton,
  CharacterErrorState,
  CharacterModal,
} from "@/modules/characters/components";
import { Character } from "@/modules/characters/types";
import { useAppSelector } from "src/store/hooks";

const FEATURED_COUNT = 6;

type StatTileProps = {
  icon: React.ReactNode;
  label: string;
  value: number;
  isLoading: boolean;
};

function StatTile({ icon, label, value, isLoading }: StatTileProps) {
  return (
    <Card size='sm' className='items-center text-center'>
      <CardContent className='flex flex-col items-center gap-1'>
        <div className='flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary'>{icon}</div>
        <p className='font-heading text-xl font-semibold'>{isLoading ? "—" : value}</p>
        <p className='text-xs text-muted-foreground'>{label}</p>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  const { isAuth } = useAppSelector((state) => state.user);
  const { characters, isLoading, isError, refetch } = useCharacters();
  const speciesQuery = useSpeciesQuery();
  const planetsQuery = usePlanetsQuery();
  const filmsQuery = useFilmsQuery();

  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectCharacter = (character: Character) => {
    setSelectedCharacter(character);
    setIsModalOpen(true);
  };

  return (
    <div className='mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12'>
      <section className='flex flex-col items-center gap-5 text-center'>
        <h1 className='font-heading text-3xl font-semibold sm:text-4xl'>Explore the Star Wars galaxy</h1>
        <p className='max-w-xl text-muted-foreground'>
          Holocron catalogs every character from the saga — species, homeworlds, and films, searchable and
          filterable in one place.
        </p>
        <Link
          to={isAuth ? "/characters" : "/register"}
          className={buttonVariants({ variant: "default", size: "lg", className: "gap-1.5" })}>
          {isAuth ? "Explore characters" : "Create an account to explore"}
          <ArrowRightIcon className='size-4' />
        </Link>
      </section>

      <section className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
        <StatTile
          icon={<UsersIcon className='size-4' />}
          label='Characters'
          value={characters.length}
          isLoading={isLoading}
        />
        <StatTile
          icon={<SparklesIcon className='size-4' />}
          label='Species'
          value={speciesQuery.data?.length ?? 0}
          isLoading={speciesQuery.isLoading}
        />
        <StatTile
          icon={<GlobeIcon className='size-4' />}
          label='Planets'
          value={planetsQuery.data?.length ?? 0}
          isLoading={planetsQuery.isLoading}
        />
        <StatTile
          icon={<FilmIcon className='size-4' />}
          label='Films'
          value={filmsQuery.data?.length ?? 0}
          isLoading={filmsQuery.isLoading}
        />
      </section>

      <section className='flex flex-col gap-4'>
        <div className='flex items-center justify-between'>
          <h2 className='font-heading text-xl font-medium'>Featured characters</h2>
          <Link to={isAuth ? "/characters" : "/register"} className='text-sm text-primary hover:underline'>
            View all
          </Link>
        </div>

        {isError ? (
          <CharacterErrorState onRetry={refetch} />
        ) : (
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {isLoading
              ? Array.from({ length: FEATURED_COUNT }).map((_, index) => <CharacterCardSkeleton key={index} />)
              : characters
                .slice(0, FEATURED_COUNT)
                .map((character) => (
                  <CharacterCard key={character.url} character={character} onSelect={handleSelectCharacter} />
                ))}
          </div>
        )}
      </section>

      <p className='text-center text-sm text-muted-foreground'>
        This app is open source —{" "}
        <a
          className='text-primary underline-offset-4 hover:underline'
          href='https://github.com/flaviuse/mern-authentification'
          data-test-id='homepage-anchor'>
          check out the code on GitHub
        </a>
        .
      </p>

      <CharacterModal character={selectedCharacter} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
