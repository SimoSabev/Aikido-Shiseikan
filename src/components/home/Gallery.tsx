import { ChapterHead } from "@/components/ChapterHead";
import { Plate } from "@/components/Media";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { PhotoKey } from "@/content/photos";
import type { Locale } from "@/lib/site";

type Tile = {
  name: PhotoKey;
  /** Placement on the 12-column grid; the two rows mirror each other (7 + 5, then 5 + 7). */
  place: string;
  aspect: string;
  sizes: string;
  focus?: string;
  alt: { bg: string; en: string };
};

/**
 * Four photographs in two mirrored rows, the heights of each row matched. Only photos marked USE
 * in dojo/photos.md, none that appear higher on the page (the seiza line is the hero), no pins,
 * no adult kneeling over a child. Captions are the alt text: factual, no invented names.
 */
const WIDE = "md:col-span-7";
const NARROW = "md:col-span-5";
const tiles: readonly Tile[] = [
  {
    name: "adults-hakama-throw",
    place: WIDE,
    aspect: "aspect-[3/2]",
    sizes: "(min-width: 1240px) 680px, (min-width: 768px) 58vw, 100vw",
    focus: "object-[30%_50%]",
    alt: { bg: "Хвърляне на тренировка за възрастни", en: "A throw in an adults class" },
  },
  {
    name: "kids-class-wide",
    place: NARROW,
    aspect: "aspect-[3/2] md:aspect-[16/15]",
    sizes: "(min-width: 1240px) 480px, (min-width: 768px) 42vw, 100vw",
    focus: "object-[60%_65%]",
    alt: { bg: "Деца се покланят в голямата зала на доджото", en: "Children bowing in the large dojo hall" },
  },
  {
    name: "hero-throw-bw-2",
    place: NARROW,
    aspect: "aspect-[3/2] md:aspect-[16/15]",
    sizes: "(min-width: 1240px) 480px, (min-width: 768px) 42vw, 100vw",
    focus: "object-[48%_55%]",
    alt: { bg: "Хвърляне пред калиграфията „Айкидо“ в залата", en: "A throw in front of the Aikido calligraphy in the hall" },
  },
  {
    name: "adults-wrist-grab",
    place: WIDE,
    aspect: "aspect-[3/2]",
    sizes: "(min-width: 1240px) 680px, (min-width: 768px) 58vw, 100vw",
    focus: "object-[55%_50%]",
    alt: { bg: "Двама упражняват хват за китка отблизо", en: "Two people practising a wrist grab up close" },
  },
];

export function Gallery({ locale }: { locale: Locale }) {
  return (
    <section className="py-[var(--section)]" aria-labelledby="gallery">
      <div className="container-x">
        <ChapterHead id="gallery" title={homeContent[locale].galleryTitle} />
        <div className="mt-[var(--s-7)] grid gap-x-8 gap-y-10 md:grid-cols-12 md:items-start">
          {tiles.map((tile) => (
            <Reveal key={tile.name} className={tile.place}>
              <Plate name={tile.name} alt={tile.alt[locale]} caption={tile.alt[locale]} sizes={tile.sizes} className={tile.aspect} imgClassName={tile.focus} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
