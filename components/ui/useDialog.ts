import { useLayoutEffect, useRef } from "react";

// The ref for a <dialog> that belongs to one page. Next.js keeps the last pages hidden instead of removing them,
// so a dialog that is still open when you press Back has to close, or it blocks every click on the next page
export function useDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);

  return ref;
}
