export interface Collection {
  id: "Mutanchi" | "Nom" | "ChubaKo" | "Boho";
  name: string;
  tagline: string;
  intro: string;
  image: string;
  defWord: string;
  defType: string;
  defMeaning: string;
}

export const collections: Collection[] = [
  {
    id: "Mutanchi",
    name: "Mutanchi",
    tagline: "Children of Nature",
    intro: "Mutanchi, which the Lepchas call themselves as, translates to 'children of nature.' These products explore material cultures through the nettle fiber grown in Dzongu, North Sikkim, with designs inspired by its natural habitats and the day-to-day life of the Sikkim Himalayas. This collection is supported by UNDP India and implemented in collaboration with MLAS (NGO) in Dzongu.",
    image: "/images/08-shirt-gangtok-syndicate-front.jpg",
    defWord: "Mutanchi",
    defType: "noun",
    defMeaning: "children of nature; human beings closely associated with nature and the forest"
  },
  {
    id: "Nom",
    name: "Nom",
    tagline: "Minimalist Landscapes",
    intro: "The NOM collection is inspired by the landscapes and the minimalistic lifestyle of the indigenous Lepcha tribes, woven by the weavers from the village of Nom in Dzongu.",
    image: "/images/21-dhurrie-nom-lights.jpg",
    defWord: "Nom",
    defType: "noun",
    defMeaning: "a mountain village in Dzongu, North Sikkim, home to traditional weavers"
  },
  {
    id: "ChubaKo",
    name: "ChubaKo",
    tagline: "Pastoral Motifs & Geology",
    intro: "Inspired by the herding routes of Banpala shepherds (Transhumance) and the geo-tectonic rock strata patterns (Sedimentary) of the Lesser Himalayan belt of Sikkim. These rugs embody the texture, patterns, and structure of mountain paths.",
    image: "/images/06-rug-and-ottoman.jpg",
    defWord: "ChubaKo",
    defType: "noun",
    defMeaning: "belonging to the cold highlands; representations of geological belts and pasture migrations"
  },
  {
    id: "Boho",
    name: "Boho",
    tagline: "Woven Bamboo Lifestyle",
    intro: "Everyday objects, woven by hand from Himalayan bamboo. Woven lanterns, coat hangers, and cutlery sets designed to replace plastic and promote sustainability.",
    image: "/images/22-bamboo lantern.jpg",
    defWord: "Boho",
    defType: "noun",
    defMeaning: "everyday mountain lifestyle objects crafted from sustainable organic materials"
  }
];
