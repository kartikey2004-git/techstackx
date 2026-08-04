import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/format";
import usePlanetsQuery from "../hooks/usePlanetsQuery";
import { formatBirthYear, formatHeightMeters, formatMassKg } from "../lib/format";
import { Character } from "../types";

type CharacterModalProps = {
  character: Character | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type DetailItemProps = {
  label: string;
  value: string;
};

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  );
}

export default function CharacterModal({ character, open, onOpenChange }: CharacterModalProps) {
  const planetsQuery = usePlanetsQuery();
  const planet = planetsQuery.data?.find((candidate) => candidate.url === character?.homeworld);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {character && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{character.name}</DialogTitle>
            <DialogDescription>{character.speciesName}</DialogDescription>
          </DialogHeader>

          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <DetailItem label="Height" value={formatHeightMeters(character.height)} />
            <DetailItem label="Mass" value={formatMassKg(character.mass)} />
            <DetailItem label="Birth year" value={formatBirthYear(character.birth_year)} />
            <DetailItem label="Created" value={formatDate(character.created)} />
            <DetailItem label="Films" value={String(character.films.length)} />
          </dl>

          <div className="flex flex-col gap-2 rounded-lg bg-muted/50 p-3">
            <h3 className="text-sm font-medium">Homeworld</h3>

            {planetsQuery.isLoading ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Skeleton className="h-9" />
                <Skeleton className="h-9" />
                <Skeleton className="h-9" />
              </div>
            ) : planetsQuery.isError ? (
              <p className="text-sm text-muted-foreground">Unable to load homeworld details.</p>
            ) : (
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <DetailItem label="Planet" value={planet?.name ?? "Unknown"} />
                <DetailItem label="Terrain" value={planet?.terrain ?? "Unknown"} />
                <DetailItem label="Climate" value={planet?.climate ?? "Unknown"} />
                <DetailItem label="Residents" value={planet ? String(planet.residents.length) : "Unknown"} />
              </dl>
            )}
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
