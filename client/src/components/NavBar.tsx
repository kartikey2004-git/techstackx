import { NavLink } from "react-router-dom";
import { useAppSelector } from "src/store/hooks";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NavBar() {
  const { isAuth, user } = useAppSelector((state) => state.user);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(buttonVariants({ variant: "ghost" }), isActive && "bg-muted");

  return (
    <nav className='flex flex-row items-center gap-1 border-b bg-card px-3 py-2'>
      <NavLink to='/home' className={navLinkClass}>
        Home
      </NavLink>
      <NavLink to='/characters' className={navLinkClass}>
        Characters
      </NavLink>

      {isAuth ? (
        <div className='flex items-center gap-1'>
          <NavLink to='/my-profile' className={navLinkClass}>
            {user?.username}
          </NavLink>
          <NavLink
            to='/logout'
            className={cn(buttonVariants({ variant: "ghost" }), "text-destructive hover:text-destructive")}>
            Logout
          </NavLink>
        </div>
      ) : (
        <div className='flex items-center gap-1'>
          <NavLink to='/login' className={navLinkClass}>
            Login
          </NavLink>
          <NavLink to='/register' className={navLinkClass}>
            Register
          </NavLink>
        </div>
      )}
    </nav>
  );
}
