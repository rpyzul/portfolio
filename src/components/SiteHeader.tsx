import Link from 'next/link';
import { PROFILE } from '@/data/projects';

export function SiteHeader() {
  return (
    <header className="w-full px-6 sm:px-12 lg:px-20 pt-8 pb-6 sm:pt-12 sm:pb-10">
      <div className="flex items-center justify-between gap-6">
        <Link
          href="/"
          className="min-h-[44px] inline-flex items-center text-[20px] sm:text-[26px] font-normal tracking-[-0.02em] text-[var(--color-bone-white)] hover:text-[var(--color-ash-gray)] transition-colors duration-150"
        >
          {PROFILE.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6 sm:gap-10"
        >
          <Link
            href="/#work"
            className="min-h-[44px] inline-flex items-center text-[20px] sm:text-[26px] font-normal tracking-[-0.02em] text-[var(--color-bone-white)] hover:text-[var(--color-ash-gray)] transition-colors duration-150"
          >
            Projects
          </Link>
          <Link
            href="/#contact"
            className="min-h-[44px] inline-flex items-center text-[20px] sm:text-[26px] font-normal tracking-[-0.02em] text-[var(--color-ash-gray)] hover:text-[var(--color-bone-white)] transition-colors duration-150"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
