import { OrbitIcon } from "lucide-react";
import { Link } from "react-router-dom";

type AuthLayoutProps = {
  children: React.ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className='mx-auto w-full max-w-6xl px-4 py-12'>
      <div className='grid overflow-hidden rounded-2xl ring-1 ring-foreground/10 lg:grid-cols-2'>
        <div className='relative hidden flex-col justify-center gap-6 overflow-hidden bg-muted/30 p-12 lg:flex'>
          <div
            className='pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-transparent'
            aria-hidden='true'
          />
          <div className='relative flex flex-col gap-4'>
            <Link to='/home' className='flex items-center gap-2 font-heading text-lg font-semibold'>
              <OrbitIcon className='size-6 text-primary' aria-hidden='true' />
              Holocron
            </Link>
            <h2 className='font-heading text-3xl font-semibold'>Explore the Star Wars galaxy</h2>
            <p className='max-w-sm text-muted-foreground'>
              Search, filter, and dig into every character, species, and world in the saga — all in one place.
            </p>
          </div>
        </div>

        <div className='flex items-center justify-center bg-card p-6 sm:p-8'>{children}</div>
      </div>
    </div>
  );
}
