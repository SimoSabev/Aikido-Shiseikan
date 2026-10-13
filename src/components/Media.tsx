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
