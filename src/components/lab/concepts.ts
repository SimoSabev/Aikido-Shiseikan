/** The four home-page concepts behind the guarded /lab route. */
export const concepts = [
  { slug: "hall", name: "Зала", idea: "Спокойно и широко: една голяма снимка е първият екран, дългите кадри се редуват с кратък текст." },
  { slug: "week", name: "Програма", idea: "Първо кога: живата седмица е главният обект, плътно и таблично, без голяма снимка." },
  { slug: "first-class", name: "Първата тренировка", idea: "История стъпка по стъпка: лепкава лява колона, бутонът върви с читателя." },
  { slug: "editorial", name: "Редакция", idea: "Като списание: огромно заглавие, изместена снимка, номерирани раздели и типографска програма." },
] as const;

export type ConceptSlug = (typeof concepts)[number]["slug"];
