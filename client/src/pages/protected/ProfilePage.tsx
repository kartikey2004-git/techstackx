import { Link } from "react-router-dom";
import { useAppSelector } from "src/store/hooks";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatMonthYear } from "@/lib/format";

export default function ProfilePage() {
  const user = useAppSelector((state) => state.user.user);

  if (!user) return null;

  return (
    <div className='mx-auto mt-8 w-full max-w-sm'>
      <Card>
        <CardHeader className='items-center text-center'>
          <Avatar name={user.username} className='size-14 text-lg' />
          <CardTitle className='text-lg'>{user.username}</CardTitle>
          <p className='text-sm text-muted-foreground'>{user.email}</p>
        </CardHeader>
        <CardContent className='flex flex-col items-center gap-4'>
          <div className='flex items-center gap-2'>
            <Badge variant={user.isVerified ? "default" : "outline"}>
              {user.isVerified ? "Verified" : "Unverified"}
            </Badge>
            <span className='text-xs text-muted-foreground'>
              Member since {user.createdAt ? formatMonthYear(user.createdAt) : "Unknown"}
            </span>
          </div>
          <Link
            to='/logout'
            className={cn(buttonVariants({ variant: "outline" }), "text-destructive hover:text-destructive")}>
            Log out
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
