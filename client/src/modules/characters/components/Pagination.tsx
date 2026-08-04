import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

const ELLIPSIS = "ellipsis" as const;

function getPageItems(page: number, pageCount: number): (number | typeof ELLIPSIS)[] {
  const items: (number | typeof ELLIPSIS)[] = [];
  const window = new Set([1, pageCount, page - 1, page, page + 1]);

  let previous = 0;
  for (let candidate = 1; candidate <= pageCount; candidate++) {
    if (!window.has(candidate)) continue;
    if (previous && candidate - previous > 1) items.push(ELLIPSIS);
    items.push(candidate);
    previous = candidate;
  }

  return items;
}

export default function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1">
      <Button
        variant="outline"
        size="icon"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}>
        <ChevronLeftIcon />
      </Button>

      {getPageItems(page, pageCount).map((item, index) =>
        item === ELLIPSIS ? (
          <span key={`ellipsis-${index}`} className="px-1.5 text-sm text-muted-foreground" aria-hidden="true">
            …
          </span>
        ) : (
          <Button
            key={item}
            variant={item === page ? "default" : "ghost"}
            size="icon"
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={cn(item === page && "pointer-events-none")}>
            {item}
          </Button>
        )
      )}

      <Button
        variant="outline"
        size="icon"
        aria-label="Next page"
        disabled={page === pageCount}
        onClick={() => onPageChange(page + 1)}>
        <ChevronRightIcon />
      </Button>
    </nav>
  );
}
