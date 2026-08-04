import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CharacterCardSkeleton() {
  return (
    <Card className="p-0 ring-1 ring-border">
      <Skeleton className="aspect-square w-full rounded-none" />
      <CardContent className="flex flex-col gap-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </CardContent>
    </Card>
  );
}
