"use client";

// Closes the dialog it is in
export function CloseButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={(event) => event.currentTarget.closest("dialog")?.close()}
      className={`grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-black/10 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-6 stroke-current stroke-[1.5]" aria-hidden="true">
        <path d="m5 5 14 14M19 5 5 19" />
      </svg>
    </button>
  );
}
