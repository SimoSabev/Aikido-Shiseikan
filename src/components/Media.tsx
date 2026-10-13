import Image from "next/image";
import type { ReactNode } from "react";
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

type HeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  as?: "h1" | "h2";
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
  number?: string;
};

export function SectionHeading({ eyebrow, title, as: Tag = "h2", lead, align = "left", className, number }: HeadingProps) {
  const isCenter = align === "center";
  return (
    <div className={`${isCenter ? "mx-auto text-center" : ""} max-w-3xl ${className ?? ""}`}>
      {eyebrow && (
        <p className={`eyebrow ${isCenter ? "justify-center" : ""}`}>
          {number && <span className="tabular-nums">{number}</span>}
          {eyebrow}
        </p>
      )}
      <Tag className={`mt-5 ${Tag === "h1" ? "text-h1" : "text-h2"}`}>{title}</Tag>
      {lead && <div className="mt-6 text-lead text-ink-soft">{lead}</div>}
    </div>
  );
}
