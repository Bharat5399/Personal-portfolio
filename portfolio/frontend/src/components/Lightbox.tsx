import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function Lightbox({ src, alt, onClose }: { src: string | null; alt: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (src && !d.open) d.showModal();
    if (!src && d.open) d.close();
  }, [src]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={alt}
      className="m-auto max-h-[92vh] max-w-[min(1200px,94vw)] rounded-2xl border border-line-strong bg-panel p-0 text-fg backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {src && (
        <div className="relative">
          <img src={src} alt={alt} className="block max-h-[88vh] w-auto" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ink/80 border border-line-strong"
            aria-label="Close image"
            autoFocus
          >
            <X size={16} />
          </button>
        </div>
      )}
    </dialog>
  );
}
