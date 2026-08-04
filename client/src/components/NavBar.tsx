import { useState } from "react";
import { OrbitIcon } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAppSelector } from "src/store/hooks";
import { buttonVariants } from "@/components/ui/button";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu";
import { cn } from "@/lib/utils";
import { getPicsumUrl } from "@/modules/characters/lib/picsum";
import UserMenu from "./UserMenu";

export default function NavBar() {
  const { isAuth, user } = useAppSelector((state) => state.user);
  const [activeMenuItem, setActiveMenuItem] = useState<string | null>(null);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(buttonVariants({ variant: "ghost" }), isActive && "bg-muted");

  return (
    <header className='sticky top-0 z-40 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80'>
      <nav className='mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5'>
        <Link to='/home' className='flex items-center gap-2 font-heading text-base font-semibold'>
          <OrbitIcon className='size-5 text-primary' aria-hidden='true' />
          Holocron
        </Link>

        <Menu
          setActive={setActiveMenuItem}
          className='order-3 w-full sm:order-none sm:w-auto'>
          <HoveredLink to='/home'>Home</HoveredLink>
          {isAuth && (
            <MenuItem setActive={setActiveMenuItem} active={activeMenuItem} item='Explore' to='/characters'>
              <ProductItem
                title='All Characters'
                description='Search, filter, and browse every character in the archive.'
                href='/characters'
                src={getPicsumUrl("nav-explore", 200)}
              />
            </MenuItem>
          )}
        </Menu>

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
