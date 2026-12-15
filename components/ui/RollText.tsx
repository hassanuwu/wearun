// Text in a link or button with the class "group". On hover it rolls up and comes back from below in the elegant font
export function RollText({ children }: { children: string }) {
  const line = "col-start-1 row-start-1 transition-[translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none";
  return (
    <span className="grid justify-items-center overflow-hidden leading-normal">
      <span className={`${line} group-hover:-translate-y-full group-focus-visible:-translate-y-full`}>{children}</span>
      <span aria-hidden="true" className={`${line} translate-y-full font-display text-[1.15em] leading-[1.3] group-hover:translate-y-0 group-focus-visible:translate-y-0`}>
        {children}
      </span>
    </span>
  );
}
