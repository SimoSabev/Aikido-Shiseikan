import { ChapterHead } from "@/components/ChapterHead";
import { Plate } from "@/components/Media";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { PhotoKey } from "@/content/photos";
import type { Locale } from "@/lib/site";

type Tile = {
  name: PhotoKey;
  /** Placement on the 12-column grid: widths and offsets differ on purpose. */
  place: string;
  aspect: string;
  sizes: string;
  focus?: string;
  alt: { bg: string; en: string };
};

/**
 * Five photographs of different widths, set asymmetrically. Only photos marked USE in
 * dojo/photos.md, none that appear higher on the page (the seiza line is the hero), no pins,
 * no adult kneeling over a child. Captions are the alt text: factual, no invented names.
 */
const tiles: readonly Tile[] = [
  {
    name: "adults-hakama-throw",
    place: "md:col-span-8",
    aspect: "aspect-[3/2]",
    sizes: "(min-width: 1200px) 740px, (min-width: 768px) 66vw, 100vw",
    focus: "object-[30%_50%]",
    alt: { bg: "Хвърляне на тренировка за възрастни", en: "A throw in an adults class" },
  },
  {
    name: "kids-class-wide",
    place: "md:col-span-4 md:mt-[var(--s-9)]",
    aspect: "aspect-[4/3]",
    sizes: "(min-width: 1200px) 360px, (min-width: 768px) 33vw, 100vw",
    focus: "object-[60%_65%]",
    alt: { bg: "Деца се покланят в голямата зала на доджото", en: "Children bowing in the large dojo hall" },
  },
  {
    name: "adults-wrist-grab",
    place: "md:col-span-4 md:col-start-2",
    aspect: "aspect-[5/4]",
    sizes: "(min-width: 1200px) 360px, (min-width: 768px) 33vw, 100vw",
    focus: "object-[55%_50%]",
    alt: { bg: "Двама упражняват хват за китка отблизо", en: "Two people practising a wrist grab up close" },
  },
  {
    name: "hero-throw-bw-2",
    place: "md:col-span-5 md:mt-[var(--s-7)]",
    aspect: "aspect-[3/2]",
    sizes: "(min-width: 1200px) 450px, (min-width: 768px) 42vw, 100vw",
    focus: "object-[48%_55%]",
    alt: { bg: "Хвърляне пред калиграфията „Айкидо“ в залата", en: "A throw in front of the Aikido calligraphy in the hall" },
  },
  {
    name: "kids-class-hall",
    place: "md:col-span-3",
    aspect: "aspect-[4/5]",
    sizes: "(min-width: 1200px) 270px, (min-width: 768px) 25vw, 100vw",
    focus: "object-[60%_60%]",
    alt: { bg: "Детската група в просторната зала с големи прозорци", en: "The children’s group in the spacious hall with large windows" },
  },
];

export function Gallery({ locale }: { locale: Locale }) {
  return (
    <section className="py-[var(--section)]" aria-labelledby="gallery">
      <div className="container-x">
        <ChapterHead id="gallery" title={homeContent[locale].galleryTitle} />
        <div className="mt-[var(--s-7)] grid gap-x-10 gap-y-10 md:grid-cols-12 md:items-start">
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
