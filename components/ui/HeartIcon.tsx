export function HeartIcon({ full }: { full: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`size-6 stroke-current stroke-[1.5] transition-[fill] ${full ? "fill-current" : "fill-transparent"}`}
      aria-hidden="true"
    >
      <path d="M12 20.5 4.2 12.7a4.9 4.9 0 0 1 0-7 4.9 4.9 0 0 1 7 0l.8.8.8-.8a4.9 4.9 0 0 1 7 0 4.9 4.9 0 0 1 0 7L12 20.5Z" />
    </svg>
  );
}
