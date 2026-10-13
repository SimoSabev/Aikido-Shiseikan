import { Photo } from "@/components/Media";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { PhotoKey } from "@/content/photos";
import type { Locale } from "@/lib/site";

const SMALL = "(min-width: 1320px) 320px, (min-width: 768px) 25vw, 50vw";

/**
 * Only photos marked USE or USE-GALLERY-ONLY in dojo/photos.md, none that
 * already appear higher on the page, no close-ups of children. Exact `sizes`
 * per tile, lazy below the fold.
 */
const tiles: { name: PhotoKey; span: string; sizes: string; focus?: string; alt: { bg: string; en: string } }[] = [
  {
    name: "seminar-group-2",
    span: "col-span-2 row-span-2 md:col-span-6",
    sizes: "(min-width: 1320px) 640px, (min-width: 768px) 50vw, 100vw",
    alt: { bg: "Групова снимка от семинар с ученици и инструктори", en: "Group photo from a seminar with students and instructors" },
  },
  {
    name: "kids-class-wide",
    span: "md:col-span-3",
    sizes: SMALL,
    focus: "object-[60%_65%]",
    alt: { bg: "Деца се покланят в голямата зала на доджото", en: "Children bowing in the large dojo hall" },
  },
  {
    name: "adults-throw-1",
    span: "md:col-span-3",
    sizes: SMALL,
    focus: "object-[55%_60%]",
    alt: { bg: "Хвърляне по двойки на тренировка за възрастни", en: "Partner throw in an adults class" },
  },
  {
    name: "adults-hakama-throw",
    span: "md:col-span-3",
    sizes: SMALL,
    focus: "object-[30%_50%]",
    alt: { bg: "Хвърляне на тренировка пред оранжевата завеса", en: "A throw in front of the orange curtain" },
  },
  {
    name: "adults-wrist-grab",
    span: "md:col-span-3",
    sizes: SMALL,
    focus: "object-[55%_50%]",
    alt: { bg: "Двама упражняват хват за китка отблизо", en: "Two people practising a wrist grab up close" },
  },
];

export function Gallery({ locale }: { locale: Locale }) {
  return (
    <section className="bg-white py-[calc(var(--section)*0.8)]" aria-labelledby="gallery">
      <div className="container-x">
        <h2 id="gallery" className="text-h2">
          {homeContent[locale].galleryTitle}
        </h2>
        <RevealGroup className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[250px] md:grid-cols-12">
          {tiles.map((tile) => (
            <RevealItem key={tile.name} className={tile.span}>
              <Photo name={tile.name} alt={tile.alt[locale]} sizes={tile.sizes} className="h-full rounded-[var(--radius-m)]" imgClassName={tile.focus} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
