import { OrbitIcon } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAppSelector } from "src/store/hooks";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import UserMenu from "./UserMenu";

export default function NavBar() {
  const { isAuth, user } = useAppSelector((state) => state.user);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(buttonVariants({ variant: "ghost" }), isActive && "bg-muted");

  return (
    <header className='sticky top-0 z-40 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80'>
      <nav className='mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5'>
        <Link to='/home' className='flex items-center gap-2 font-heading text-base font-semibold'>
          <OrbitIcon className='size-5 text-primary' aria-hidden='true' />
          Holocron
        </Link>

        <div className='order-3 flex w-full items-center justify-center gap-1 sm:order-none sm:w-auto'>
          <NavLink to='/home' className={navLinkClass}>
            Home
          </NavLink>
          {isAuth && (
            <NavLink to='/characters' className={navLinkClass}>
              Characters
            </NavLink>
          )}
        </div>

        <div className='flex items-center gap-2'>
          {isAuth && user ? (
            <UserMenu user={user} />
          ) : (
            <div className='flex items-center gap-1'>
              <NavLink to='/login' className={navLinkClass}>
                Login
              </NavLink>
              <NavLink to='/register' className={cn(buttonVariants({ variant: "default" }))}>
                Register
              </NavLink>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
