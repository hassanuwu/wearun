import Form from "next/form";

// Opens /shop?q=your words. The grid reads them from the address, like the type filter
export function SearchField({ className, onSearch }: { className: string; onSearch?: () => void }) {
  return (
    <Form
      action="/shop#products"
      role="search"
      onSubmit={onSearch}
      className={`flex items-center rounded-full bg-current/5 transition-colors focus-within:ring-1 focus-within:ring-current/40 hover:bg-current/10 ${className}`}
    >
      <button type="submit" aria-label="Search" className="p-1.5">
        <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      </button>
      <input
        name="q"
        type="search"
        required
        aria-label="Search shoes and accessories"
        placeholder="Search"
        className="w-full min-w-0 bg-transparent pr-4 font-medium outline-none placeholder:text-current/60"
      />
    </Form>
  );
}
