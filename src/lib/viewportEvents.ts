type Listener = () => void;

const scrollListeners = new Set<Listener>();
const resizeListeners = new Set<Listener>();

function handleScroll() {
  for (const listener of scrollListeners) {
    listener();
  }
}

function handleResize() {
  for (const listener of resizeListeners) {
    listener();
  }
}

export function subscribeScroll(listener: Listener): () => void {
  if (scrollListeners.size === 0) {
    window.addEventListener('scroll', handleScroll, { passive: true });
  }
  scrollListeners.add(listener);

  return () => {
    scrollListeners.delete(listener);
    if (scrollListeners.size === 0) {
      window.removeEventListener('scroll', handleScroll);
    }
  };
}

export function subscribeResize(listener: Listener): () => void {
  if (resizeListeners.size === 0) {
    window.addEventListener('resize', handleResize, { passive: true });
  }
  resizeListeners.add(listener);

  return () => {
    resizeListeners.delete(listener);
    if (resizeListeners.size === 0) {
      window.removeEventListener('resize', handleResize);
    }
  };
}

export function findNextLayeredSection(node: HTMLElement | null): HTMLElement | null {
  let cursor = node?.nextElementSibling as HTMLElement | null;
  while (cursor) {
    if (cursor.hasAttribute('data-layered-section')) {
      return cursor;
    }
    cursor = cursor.nextElementSibling as HTMLElement | null;
  }
  return null;
}
