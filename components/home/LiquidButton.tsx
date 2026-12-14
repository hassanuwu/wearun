// A round arrow button made of liquid glass. The .liquid look and its wobble are in globals.css
export function LiquidButton({ label, flip, onClick }: { label: string; flip?: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="liquid grid size-16 place-items-center md:size-24">
      <svg
        viewBox="0 0 24 24"
        className={`size-6 fill-none stroke-current stroke-[1.5] md:size-8 ${flip ? "rotate-180" : ""}`}
        aria-hidden="true"
      >
        <path d="M4 12h16m-6-6 6 6-6 6" />
      </svg>
    </button>
  );
}
