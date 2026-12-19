type Sticker = 'stamp' | 'candy-canes' | 'cocoa' | 'hearts';

/** Decorative cells from the regenerated, transparent Christmas sticker sheet. */
export function ChristmasSticker({ kind, className = '' }: { kind: Sticker; className?: string }) {
  return <span aria-hidden="true" className={`christmas-sticker sticker-${kind} ${className}`} />;
}
