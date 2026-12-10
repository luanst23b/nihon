import * as React from "react";
import { X } from "lucide-react";

export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a0f08]/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 text-[#2b1d14] shadow-[0_24px_60px_-16px_rgba(43,29,20,0.4)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-[#dfd2b5] pb-2.5">
          {title && <h3 className="text-lg font-extrabold text-[#1a0f08]">{title}</h3>}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg border border-[#cbb78c] bg-[#f8f1dd] p-1.5 text-[#6b4f39] hover:bg-[#efe3c6] hover:text-[#1a0f08] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

