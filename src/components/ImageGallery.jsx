import Image from "next/image";

/**
 * ImageGallery — renders an ordered list of project images with captions.
 * Each item: { src, alt, caption? }
 * Maintains 16:9 aspect ratio by default.
 */
export function ImageGallery({ images = [] }) {
  if (!images || images.length === 0) return null;

  const valid = images.filter(
    (img) => img?.src && !img.src.startsWith("[")
  );
  if (valid.length === 0) return null;

  return (
    <section aria-label="Project gallery">
      <h2 className="text-xl font-semibold tracking-tight mb-5">Gallery</h2>
      <div className="flex flex-col gap-6">
        {valid.map((img, i) => (
          <figure key={img.src + i} className="flex flex-col gap-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                src={img.src}
                alt={img.alt || `Project screenshot ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1100px"
              />
            </div>
            {img.caption && (
              <figcaption className="text-sm text-muted-foreground text-center px-4">
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
