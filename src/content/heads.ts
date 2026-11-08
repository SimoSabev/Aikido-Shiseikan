export interface PageHeadImage {
  src: string;
  width: number;
  height: number;
  /** object-position on wide screens, e.g. "50% 46%" */
  pos?: string;
  /** object-position on phones */
  posm?: string;
}

/**
 * The page-head photographs (design v25): real dojo photographs, black and white and darkened
 * evenly so white text passes AA on every pixel (pre-rendered in docs/concepts-v2/assets/photos).
 * Positions are the concept's --pos (wide) and --posm (phone), moved where a face sat under the path
 * home or the title (/курс: Sensei above the text at 1440, the hall between him and the row on phones;
 * /програма: the pair on the right on phones; /новини: the thrown face above the path home at 1440).
 */
export const pageHeads = {
  programa: { src: "/media/v25/photos/head-programa.webp", width: 2000, height: 1000, pos: "50% 46%", posm: "72% 50%" },
  kurs: { src: "/media/v25/photos/head-kurs.webp", width: 2000, height: 1000, pos: "50% 80%", posm: "26% 50%" },
  zapis: { src: "/media/v25/photos/head-zapis.webp", width: 2000, height: 1000, pos: "50% 50%", posm: "62% 50%" },
  sensei: { src: "/media/v25/photos/head-sensei.webp", width: 1444, height: 722, pos: "50% 60%", posm: "40% 50%" },
  kontakti: { src: "/media/v25/photos/head-kontakti.webp", width: 2000, height: 1000, pos: "50% 80%", posm: "40% 60%" },
  novini: { src: "/media/v25/photos/head-novini.webp", width: 1800, height: 900, pos: "50% 85%", posm: "52% 50%" },
} satisfies Record<string, PageHeadImage>;
