export interface Product {
  id: string;
  code: string;
  name: string;
  collection: "Mutanchi" | "Nom" | "ChubaKo" | "Boho";
  description: string;
  materials: string;
  size?: string;
  image: string;
  detailImage?: string;
  defWord: string;
  defType: string;
  defMeaning: string;
}

export const products: Product[] = [
  {
    id: "mutanchi-gtk-01",
    code: "MUTANCHI_GTK_01",
    name: "Dhurrie (\"Gangtok\")",
    collection: "Mutanchi",
    description: "Gangtok's surface is a handwoven nettle and wool base carrying a hand-embroidered cityscape — terrace views, winding roads, and colorful threads depicting playful traffic.",
    materials: "Nettle, Cotton, Acrylic wool",
    size: "66\"×25\"",
    image: "/images/11-dhurrie-gangtok.jpg",
    defWord: "Mutanchi",
    defType: "noun",
    defMeaning: "children of nature"
  },
  {
    id: "mutanchi-rng-01",
    code: "MUTANCHI_RNG_01",
    name: "Dhurrie (\"Raong\")",
    collection: "Mutanchi",
    description: "\"Raong\" — hand-embroidered abstract drawings in red capturing the chaotic, untamed energy of mountain peaks and valleys.",
    materials: "Nettle, Cotton",
    size: "55\"×38\"",
    image: "/images/12-dhurrie-raong.jpg",
    defWord: "Mutanchi",
    defType: "noun",
    defMeaning: "children of nature"
  },
  {
    id: "mutanchi-iskuss-01",
    code: "MUTANCHI_ISKUSS_01",
    name: "Dhurrie (\"IskussMe\")",
    collection: "Mutanchi",
    description: "\"IskussMe\" — a handwoven scene from Sikkim: an electric post with tangled lines, chayote squash (iskus) vines, sparrows, and a squirrel, in raw, playful embroidery.",
    materials: "Nettle, Cotton",
    size: "58\"×25\"",
    image: "/images/13-dhurrie-iskussme.jpg",
    defWord: "Mutanchi",
    defType: "noun",
    defMeaning: "children of nature"
  },
  {
    id: "mutanchi-rusyuko-01",
    code: "MUTANCHI_RuSyuKo_01",
    name: "Dhurrie (\"RuSyuKo\")",
    collection: "Mutanchi",
    description: "Hand-embroidered lines forming three mountains — Rungdok Chu, Syumfyok Chu and Kolung Ney Chu — where the Rongyong and Rongyu rivers meet in North Sikkim.",
    materials: "Nettle, Cotton",
    size: "52\"×25\"",
    image: "/images/05-dhurrie-rug-rusyuko.jpg",
    defWord: "Mutanchi",
    defType: "noun",
    defMeaning: "children of nature"
  },
  {
    id: "mutanchi-shrt-gs",
    code: "MUTANCHI_SHRT_GS",
    name: "Shirt (\"Gangtok Syndicate\")",
    collection: "Mutanchi",
    description: "\"Gangtok Syndicate\" — handwoven, hand-embroidered shirt covered in tiny embroidered figures and vehicles depicting street life.",
    materials: "Nettle, Wool",
    size: "M / L / XL",
    image: "/images/08-shirt-gangtok-syndicate-front.jpg",
    detailImage: "/images/07-shirt-gangtok-syndicate-back.jpg",
    defWord: "Mutanchi",
    defType: "noun",
    defMeaning: "children of nature"
  },
  {
    id: "mutanchi-shrt-ts",
    code: "MUTANCHI_SHRT_TS",
    name: "Shirt (\"Temi Sakura\")",
    collection: "Mutanchi",
    description: "\"Temi Sakura\" (referencing Temi in Sikkim and cherry blossom motifs) — handwoven and hand-embroidered shirt.",
    materials: "Nettle, Wool",
    size: "M / L / XL",
    image: "/images/18-shirt-temi-sakura-front.jpg",
    detailImage: "/images/17-shirt-temi-sakura-back.jpg",
    defWord: "Mutanchi",
    defType: "noun",
    defMeaning: "children of nature"
  },
  {
    id: "mutanchi-shrt-bb",
    code: "MUTANCHI_SHRT_B&B",
    name: "Shirt (\"Bangera & Baas\")",
    collection: "Mutanchi",
    description: "\"Bangera & Baas\" (referencing sparrow and bamboo motifs) — handwoven and hand-embroidered shirt.",
    materials: "Nettle, Wool",
    size: "M / L / XL",
    image: "/images/20-shirt-bangera-baas-front.jpg",
    detailImage: "/images/19-shirt-bangera-baas-back.jpg",
    defWord: "Mutanchi",
    defType: "noun",
    defMeaning: "children of nature"
  },
  {
    id: "boho-h005",
    code: "BOHO_H005",
    name: "Trekkers Cutlery Set",
    collection: "Boho",
    description: "The LA Trekkers Cutlery Set is designed to replace all plastic cutlery from trekking sites in the Himalayas, and promotes carrying your own cutlery to reduce plastic use in everyday life.",
    materials: "Bamboo",
    image: "/images/14-trekkers-cutlery-set.jpg",
    defWord: "trek",
    defType: "verb",
    defMeaning: "carry your own, leave no plastic behind"
  },
  {
    id: "boho-h003",
    code: "BOHO_H003",
    name: "Bamboo Coat Hanger",
    collection: "Boho",
    description: "Hand-shaped bamboo coat hanger.",
    materials: "Bamboo",
    image: "/images/09-bamboo-coat-hanger.jpg",
    defWord: "hang",
    defType: "verb",
    defMeaning: "attach or be attached to a hook on a wall"
  },
  {
    id: "boho-bot001",
    code: "BOT001",
    name: "Pendant Lamp",
    collection: "Boho",
    description: "Hand-woven bamboo pendant lamp.",
    materials: "Bamboo",
    size: "18\"×12\"",
    image: "/images/15-pendant-lamp-bot001.jpg",
    detailImage: "/images/22-bamboo lantern.jpg",
    defWord: "glow",
    defType: "verb",
    defMeaning: "give out steady light without flame"
  },
  {
    id: "boho-lanterns",
    code: "BOHO_LANTERNS",
    name: "Bamboo Lanterns",
    collection: "Boho",
    description: "Handcrafted bamboo lanterns that emit a warm, natural glow, showcasing the intricate basketry skills of Dzongu artisans.",
    materials: "Bamboo",
    image: "/images/04-mini-bamboo-lanterns.jpg",
    detailImage: "/images/03-bamboo-lanterns-glow.jpg",
    defWord: "glow",
    defType: "verb",
    defMeaning: "give out steady light without flame"
  },
  {
    id: "nom-lights",
    code: "NOM_LIGHTS",
    name: "Dhurrie",
    collection: "Nom",
    description: "Handwoven nettle + cotton dhurrie inspired by the minimalistic lifestyle of the indigenous tribes of Dzongu.",
    materials: "Nettle, Cotton",
    size: "4'×6' (L) / 3'×5' (M) / 2'×3' (S)",
    image: "/images/21-dhurrie-nom-lights.jpg",
    defWord: "nom",
    defType: "noun",
    defMeaning: "a village in Dzongu where Lepcha weavers craft minimalistic textiles"
  },
  {
    id: "ck-001-gr23",
    code: "CK_001_GR23",
    name: "Rug (\"Grazing Grounds\")",
    collection: "ChubaKo",
    description: "Rug depicting pastoral herding movement of the Banpala sheep through the seasons.",
    materials: "Nettle, Cotton, Banpala Wool",
    size: "5'×3'",
    image: "/images/06-rug-and-ottoman.jpg",
    defWord: "transhumance",
    defType: "noun",
    defMeaning: "seasonal movement of herders between lowland winter pastures and high summer pastures"
  }
];
