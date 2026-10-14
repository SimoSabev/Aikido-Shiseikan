import Image from "next/image";
import type { PhotoKey } from "@/content/photos";
import { photos } from "@/content/photos";

type PhotoProps = {
  name: PhotoKey;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fill?: boolean;
};

export function Photo({ name, alt, sizes, className, imgClassName, priority, fill }: PhotoProps) {
  const p = photos[name];
  const image = fill ? (
    <Image src={p.src} alt={alt} fill sizes={sizes} quality={85} priority={priority} className={`object-cover ${imgClassName ?? ""}`} />
  ) : (
    <Image
      src={p.src}
      alt={alt}
      width={p.width}
      height={p.height}
      sizes={sizes}
      quality={85}
      priority={priority}
      className={`h-full w-full object-cover ${imgClassName ?? ""}`}
    />
  );
  return (
    <div data-photo="" className={`relative overflow-hidden ${className ?? ""}`}>
      {image}
    </div>
  );
}

type PlateProps = PhotoProps & {
  /** A factual caption below the plate (the alt text, never an invented name). */
  caption?: string;
  /** Classes for the <figure>: grid placement and margins. `className` styles the photo itself (aspect ratio). */
  figureClassName?: string;
};

/** A mounted plate: the photograph on a card-coloured mat with a hairline, caption in italic below. */
export function Plate({ caption, figureClassName, ...photo }: PlateProps) {
  return (
    <figure className={figureClassName}>
      <div className="plate">
        <Photo {...photo} />
      </div>
      {caption && <figcaption className="plate-caption">{caption}</figcaption>}
    </figure>
  );
}
