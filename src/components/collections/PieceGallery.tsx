import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EditorialImage } from "@/lib/collections";

export function PieceGallery({ images }: { images: readonly EditorialImage[] }) {
  const [selected, setSelected] = useState(0);
  const image = images[selected];
  const move = (step: number) =>
    setSelected((current) => (current + step + images.length) % images.length);
  if (!image) {
    return (
      <div className="tone-stone flex aspect-[4/5] min-w-0 flex-col justify-between p-6 md:p-10">
        <p className="eyebrow text-muted-foreground tracking-normal">Piece / Imagery pending</p>
        <div className="max-w-sm border-t pt-8">
          <p className="font-serif text-3xl font-light leading-tight md:text-5xl">
            No verified imagery has been supplied.
          </p>
          <p className="caption mt-6 text-muted-foreground tracking-normal">
            No conceptual illustration stands in for a BHUNIA Piece.
          </p>
        </div>
        <p className="caption mt-10 text-muted-foreground tracking-normal">
          Awaiting approved imagery
        </p>
      </div>
    );
  }
  const navigation = (
    <div className="flex items-center gap-3">
      <Button
        variant="ghost"
        size="icon"
        className="h-11 w-11"
        aria-label="Previous image"
        onClick={() => move(-1)}
        disabled={images.length < 2}
      >
        <ArrowLeft aria-hidden />
      </Button>
      <p className="caption min-w-12 text-center tracking-normal" role="status" aria-live="polite">
        {selected + 1} / {images.length}
      </p>
      <Button
        variant="ghost"
        size="icon"
        className="h-11 w-11"
        aria-label="Next image"
        onClick={() => move(1)}
        disabled={images.length < 2}
      >
        <ArrowRight aria-hidden />
      </Button>
    </div>
  );
  return (
    <div
      role="region"
      aria-label="Piece image gallery"
      className="min-w-0"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <figure>
        <div className="tone-stone flex aspect-[4/5] items-center justify-center overflow-hidden">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-full w-full object-contain"
            loading="eager"
            decoding="async"
          />
        </div>
        <figcaption className="caption mt-4 text-muted-foreground tracking-normal">
          {image.caption}
        </figcaption>
      </figure>
      <div className="mt-4 flex items-center justify-between gap-3 border-y py-2">
        {navigation}
        <Dialog.Root>
          <Dialog.Trigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11"
              aria-label="Enlarge image"
              title="Enlarge image"
            >
              <Expand aria-hidden />
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/80" />
            <Dialog.Content
              className="fixed inset-3 z-50 flex min-w-0 flex-col bg-background p-4 sm:inset-8 sm:p-6"
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  event.stopPropagation();
                  move(event.key === "ArrowRight" ? 1 : -1);
                }
              }}
            >
              <div className="flex items-center justify-between gap-4 border-b pb-3">
                <Dialog.Title className="font-serif text-2xl tracking-normal">
                  Piece imagery
                </Dialog.Title>
                <Dialog.Close asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-11 w-11"
                    aria-label="Close enlarged image"
                  >
                    <X aria-hidden />
                  </Button>
                </Dialog.Close>
              </div>
              <div className="flex min-h-0 flex-1 justify-center py-4">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="h-full max-h-full w-full object-contain"
                />
              </div>
              <Dialog.Description className="caption tracking-normal">
                {image.caption}
              </Dialog.Description>
              {navigation}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3" aria-label="Image selection">
          {images.map((item, index) => (
            <Button
              key={`${item.src}-${index}`}
              variant="ghost"
              className="h-20 w-16 shrink-0 rounded-none border p-1"
              aria-label={`Show image ${index + 1}: ${item.alt}`}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <img
                src={item.src}
                alt=""
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
