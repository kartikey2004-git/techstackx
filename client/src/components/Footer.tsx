import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import { OrbitIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { FloatingDock } from "@/components/ui/floating-dock";

const SOCIAL_LINKS = [
  {
    title: "GitHub",
    href: "https://github.com/kartikey2004-git",
    icon: <IconBrandGithub className="h-full w-full text-muted-foreground" />,
  },
  {
    title: "X",
    href: "https://x.com/kartikeybuilds",
    icon: <IconBrandX className="h-full w-full text-muted-foreground" />,
  },
  {
    title: "Instagram",
    href: "https://instagram.com/k4rtikhuu",
    icon: <IconBrandInstagram className="h-full w-full text-muted-foreground" />,
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/kartikey-bhatnagar-dev",
    icon: <IconBrandLinkedin className="h-full w-full text-muted-foreground" />,
  },
];

export default function Footer() {
  return (
    <footer className='border-t bg-card'>
      <div className='mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8'>
        <div className='flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between'>
          <div className='flex flex-col items-start gap-2 text-left'>
            <Link to='/home' className='flex items-center gap-2 font-heading text-base font-semibold'>
              <OrbitIcon className='size-5 text-primary' aria-hidden='true' />
              Holocron
            </Link>
            <p className='max-w-sm text-sm text-muted-foreground'>
              A companion for browsing the galaxy&apos;s characters, species, and worlds.
            </p>
          </div>

          <nav aria-label='Footer' className='flex flex-wrap items-center gap-x-5 gap-y-1 text-sm'>
            <Link to='/home' className='text-muted-foreground hover:text-foreground'>
              Home
            </Link>
            <Link to='/characters' className='text-muted-foreground hover:text-foreground'>
              Characters
            </Link>
          </nav>
        </div>

        <div className='flex w-full justify-end'>
          <FloatingDock items={SOCIAL_LINKS} desktopClassName='mx-0 h-14' mobileClassName='' />
        </div>
      </div>
    </footer>
  );
}
