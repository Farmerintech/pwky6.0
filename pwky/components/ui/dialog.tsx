"use client";
import * as D from "@radix-ui/react-dialog";
export const Dialog = D.Root, DialogTitle = D.Title, DialogDescription = D.Description;
export function DialogContent({ children }: { children: React.ReactNode }) {
  return <D.Portal><D.Overlay className="fixed inset-0 z-40 bg-navy/80 backdrop-blur-sm" />
    <D.Content className="fixed left-1/2 top-1/2 z-50 max-h-[85vh] w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl bg-white text-navy">
      {children}<D.Close aria-label="Close" className="absolute right-4 top-3 h-9 w-9 rounded-full bg-white text-xl font-bold text-navy">×</D.Close>
    </D.Content></D.Portal>;
}
