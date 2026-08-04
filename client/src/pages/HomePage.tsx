import { useState } from "react";
import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { buttonVariants } from "@/components/ui/button";
import { FlipWords } from "@/components/ui/flip-words";
import { FocusCards } from "@/components/ui/focus-cards";
import { ParallaxHeroImages } from "@/components/ui/parallax-hero-images";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip } from "@/components/ui/tooltip-card";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { useCharacters } from "@/modules/characters/hooks";
import { CharacterErrorState, CharacterModal } from "@/modules/characters/components";
import { getPicsumUrl } from "@/modules/characters/lib/picsum";
import { Character } from "@/modules/characters/types";
import { useAppSelector } from "src/store/hooks";

const FEATURED_COUNT = 6;
const HERO_IMAGES = Array.from({ length: 8 }, (_, index) => getPicsumUrl(`hero-${index}`, 400));

export default function HomePage() {
  const { isAuth } = useAppSelector((state) => state.user);
  const { characters, isLoading, isError, refetch } = useCharacters();

  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectCharacter = (character: Character) => {
    setSelectedCharacter(character);
    setIsModalOpen(true);
  };

  const featuredCharacters = characters.slice(0, FEATURED_COUNT);

  return (
    <div className='mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12'>
      <section className='relative flex flex-col items-center gap-5 overflow-hidden rounded-2xl px-4 py-16 text-center sm:py-24'>
        <ParallaxHeroImages images={HERO_IMAGES} className='opacity-100' />

        <div className="relative z-10 flex flex-col items-center gap-5 text-center">
          <h1 className="font-heading text-2xl font-semibold leading-tighter sm:text-3xl ">
            <span className="-mb-6">
              Explore the Star Wars
            </span>

            <TypewriterEffectSmooth
              words={[
                {
                  text: "galaxy",
                  className: "text-foreground dark:text-foreground font-normal text-5xl",
                },
              ]}
              cursorClassName="bg-primary"
              className="mt-2 justify-center"
            />
          </h1>

          <p className="max-w-xs text-muted-foreground -mt-6">
            Browse every{" "}
            <FlipWords
              words={["character", "species", "planet", "film"]}
              className="font-heading text-primary"
            />{" "}
            from the saga, searchable and filterable in one place.
          </p>

          <Link
            to={isAuth ? "/characters" : "/register"}
            className={buttonVariants({
              variant: "default",
              size: "lg",
              className: "gap-1.5",
            })}
          >
            {isAuth ? "Explore characters" : "Create an account to explore"}
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </section>

      <section className='flex flex-col items-center gap-4 text-center'>
        <h2 className='font-heading text-xl font-medium'>What this is all about</h2>
        <p className='max-w-2xl text-muted-foreground'>
          <Tooltip content="In Star Wars lore, a holocron is a crystal-based device used to store vast archives of knowledge.">
            <span className='cursor-help underline decoration-dotted underline-offset-4'>Holocron</span>
          </Tooltip>{" "}
          is a browser for the Star Wars universe, built on top of{" "}
          <Tooltip content="The Star Wars API — a free, community-maintained REST API with data on every character, planet, species, starship, and film from the saga.">
            <span className='cursor-help underline decoration-dotted underline-offset-4'>SWAPI</span>
          </Tooltip>
          . Search, filter, and dig into character details — species, homeworlds, and film appearances — all in one
          place.
        </p>
      </section>

      <section className='flex flex-col gap-4'>
        <div className='flex items-center justify-between p-20'>
          <h2 className='font-heading text-xl font-medium'>Featured characters</h2>
          <Link to={isAuth ? "/characters" : "/register"} className='text-sm text-primary hover:underline'>
            View all
          </Link>
        </div>

        {isError ? (
          <CharacterErrorState onRetry={refetch} />
        ) : isLoading ? (
          <div className='grid grid-cols-1 gap-10 md:grid-cols-3'>
            {Array.from({ length: FEATURED_COUNT }).map((_, index) => (
              <Skeleton key={index} className='h-60 w-full rounded-lg md:h-96' />
            ))}
          </div>
        ) : (
          <FocusCards
            cards={featuredCharacters.map((character) => ({
              title: character.name,
              src: getPicsumUrl(character.id, 480),
            }))}
            onCardClick={(index) => handleSelectCharacter(featuredCharacters[index])}
          />
        )}
      </section>

      <p className='text-center text-sm text-muted-foreground'>
        This app is open source |{" "}
        <a
          className='text-primary underline-offset-4 hover:underline'
          href='https://github.com/kartikey2004-git/techstackx'
          data-test-id='homepage-anchor'>
          check out the code on GitHub
        </a>
      </p>

      <CharacterModal character={selectedCharacter} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
