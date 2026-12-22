'use client';

export function BackToTopButton() {
  function scrollToTop() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 self-start sm:self-auto border border-[var(--color-control-border)] px-4 text-[var(--color-bone)] transition-colors hover:border-[var(--color-brass)] hover:text-[var(--color-brass)]"
    >
      <span>Back to top</span>
      <span aria-hidden="true">↑</span>
    </button>
  );
}
