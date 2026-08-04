import { cn } from "@/lib/utils"

function getInitials(name: string): string {
  return name.trim().slice(0, 2).toUpperCase()
}

type AvatarProps = React.ComponentProps<"div"> & {
  name: string
}

function Avatar({ name, className, ...props }: AvatarProps) {
  return (
    <div
      data-slot="avatar"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-medium text-primary select-none",
        className
      )}
      {...props}>
      {getInitials(name)}
    </div>
  )
}

export { Avatar }
