"use client";

import { CloseButton } from "@/components/ui/CloseButton";
import { useDialog } from "@/components/ui/useDialog";
import { shoeSizes } from "@/data/details";

// The "Size guide" button and the table it opens
export function SizeGuide({ fit }: { fit: string }) {
  const guide = useDialog();

  return (
    <>
      <button
        type="button"
        onClick={() => guide.current?.showModal()}
        className="cursor-pointer py-1 text-sm font-medium underline underline-offset-4 hover:opacity-60"
      >
        Size guide
      </button>
      <dialog
        ref={guide}
        aria-label="Size guide"
        onClick={(event) => event.target === event.currentTarget && guide.current?.close()}
        className="viewer m-auto w-[min(34rem,calc(100%-2rem))] bg-white text-background"
      >
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between">
            <h2 className="font-display text-4xl">Size guide</h2>
            <CloseButton className="-mt-2 -mr-3" />
          </div>
          <p className="mt-3 text-sm text-black/60">
            Stand on a sheet of paper, mark your heel and your longest toe, and measure between the two. {fit}
          </p>
          <table className="mt-6 w-full text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-black/20">
                {["US men", "US women", "EU", "Foot in cm"].map((title) => (
                  <th key={title} scope="col" className="py-2 font-medium">
                    {title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shoeSizes.map(({ men, women, eu, cm }) => (
                <tr key={men} className="border-b border-black/10">
                  <td className="py-2">{men}</td>
                  <td>{women}</td>
                  <td>{eu}</td>
                  <td>{cm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </dialog>
    </>
  );
}
