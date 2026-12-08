export function Spark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 2 C17 12 20 15 30 16 C20 17 17 20 16 30 C15 20 12 17 2 16 C12 15 15 12 16 2 Z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ onClick, label }: { onClick?: () => void; label: string }) {
  return (
    <button className="logo" onClick={onClick} aria-label={label}>
      <Spark className="logo__spark" />
      <span>
        PRO<b>BLESK</b>
      </span>
    </button>
  );
}
