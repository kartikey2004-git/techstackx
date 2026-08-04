import { Link } from "react-router-dom";

import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatMonthYear } from "@/lib/format";
import { User } from "src/store/actions/user";

type UserMenuProps = {
  user: User;
};

export default function UserMenu({ user }: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open account menu"
        className="rounded-full  outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <Avatar name={user.username} className="bg-card border" />
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <div className="flex bg-card borderitems-center gap-3 px-2.5 py-2">
          <Avatar name={user.username} className="size-9 bg-card" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium">{user.username}</span>
            <span className="truncate text-xs text-muted-foreground">{user.email}</span>
            <span className="text-xs text-muted-foreground">
              Member since {user.createdAt ? formatMonthYear(user.createdAt) : "Unknown"}
            </span>
          </div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuLinkItem render={<Link to="/my-profile" />}>Profile</DropdownMenuLinkItem>

        <DropdownMenuSeparator />

        <DropdownMenuLinkItem
          render={<Link to="/logout" />}
          className="text-destructive data-[highlighted]:bg-destructive/10 data-[highlighted]:text-destructive">
          Logout
        </DropdownMenuLinkItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
