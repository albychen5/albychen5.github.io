export interface DrinkDate {
  label: string;
  date: string;
}

export interface SakeEntry {
  slug: string;
  name: string;
  japaneseName: string;
  producer: string;
  producerJa: string;
  prefecture: string;
  region: string;
  sakeType: string;
  drinkDates: DrinkDate[];
  image: string;
  rice: string;
  polishingRatio: string;
  abv: string;
  flavorTags: string[];
  description: string;
  pairings: string;
}

export const SAKES: SakeEntry[] = [
  {
    "slug": "abe-black-junmai",
    "name": "Abe Black Label",
    "japaneseName": "あべ ブラック",
    "producer": "Abe Shuzo",
    "producerJa": "阿部酒造",
    "prefecture": "Niigata",
    "region": "Chubu",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Nov 2025",
        "date": "2025-11-21"
      }
    ],
    "image": "/sake-library/bottles/abe-black-junmai.svg",
    "rice": "Niigata-grown Sake Rice",
    "polishingRatio": "60%",
    "abv": "15%",
    "flavorTags": [
      "High Acidity",
      "Juicy Umami",
      "Modern Niigata",
      "Crisp"
    ],
    "description": "Crafted by sixth-generation brewer Yuta Abe in Kashiwazaki, Niigata, putting rice umami and vibrant acidity at center stage. Breakaway modern Niigata craftsmanship: subtle muscat and green-apple aromas give way to a dense core of savory grain richness cut cleanly by tangy lactic-malic acidity.",
    "pairings": "Grilled meats, gyoza, yakitori with tare, rich seafood"
  },
  {
    "slug": "abe-natsuzake-2025",
    "name": "Abe Natsuzake (Summer Sake)",
    "japaneseName": "あべ 夏酒",
    "producer": "Abe Shuzo",
    "producerJa": "阿部酒造",
    "prefecture": "Niigata",
    "region": "Chubu",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Sep 2025",
        "date": "2025-09-05"
      }
    ],
    "image": "/sake-library/bottles/abe-natsuzake-2025.svg",
    "rice": "Niigata Sake Rice (Tank #2)",
    "polishingRatio": "60%",
    "abv": "14%",
    "flavorTags": [
      "Refreshing Sourness",
      "Citrus Pith",
      "Light & Zesty",
      "Summer"
    ],
    "description": "Abe Shuzo's single-tank seasonal summer bottling (Tank No. 2, 60% polish), designed for warm-weather refreshment. Brisk lemon-lime acidity and a delicate spritz lift clean notes of green melon and steamed rice, finishing crisp, tart, and thirst-quenching.",
    "pairings": "Ceviche, salt-grilled yakitori, chilled summer small plates"
  },
  {
    "slug": "akabu-genten-kaiki",
    "name": "Akabu Genten Kaiki (IMADEYA)",
    "japaneseName": "赤武 AKABU 原点回帰",
    "producer": "Akabu Shuzo",
    "producerJa": "赤武酒造",
    "prefecture": "Iwate",
    "region": "Tohoku",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-08"
      }
    ],
    "image": "/sake-library/bottles/akabu-genten-kaiki.svg",
    "rice": "Iwate Yuinochi / Ginotome",
    "polishingRatio": "50%",
    "abv": "14%",
    "flavorTags": [
      "Crisp Pear",
      "Clean Umami",
      "Modern",
      "Fresh"
    ],
    "description": "An exclusive IMADEYA collaboration titled 'Return to Origins,' celebrating head brewer Ryunosuke Furudate's vision for next-generation Iwate sake. Clean orchard aromas of Asian pear and young melon open onto a supple, low-ABV frame with crystal-clear rice sweetness and a brisk, uplifting finish.",
    "pairings": "Seasonal sashimi, grilled poultry, light izakaya plates"
  },
  {
    "slug": "akabu-junmai-daiginjo",
    "name": "Akabu Junmai Daiginjo",
    "japaneseName": "赤武 AKABU 純米大吟醸",
    "producer": "Akabu Shuzo",
    "producerJa": "赤武酒造",
    "prefecture": "Iwate",
    "region": "Tohoku",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "May 2026",
        "date": "2026-05-29"
      }
    ],
    "image": "/sake-library/bottles/akabu-junmai-daiginjo.svg",
    "rice": "Iwate Yuinochi",
    "polishingRatio": "40%",
    "abv": "15%",
    "flavorTags": [
      "White Peach",
      "Apple Blossom",
      "Polished",
      "Crisp"
    ],
    "description": "Emblazoned with Akabu's iconic crimson samurai kabuto crest, this flagship junmai daiginjo showcases Iwate's premier Yuinochi rice polished to 40%. Delicate aromas of white peach, crisp red apple, and honeysuckle flow across a silky, transparent palate with poised acidity and a refined finish.",
    "pairings": "Sashimi moriawase, steamed crab, sea urchin, delicate poultry"
  },
  {
    "slug": "akabu-nakatsuka-junmai-daiginjo",
    "name": "Akabu × Nakatsuka Junmai Daiginjo",
    "japaneseName": "赤武 AKABU 中務 純米大吟醸",
    "producer": "Akabu Shuzo",
    "producerJa": "赤武酒造",
    "prefecture": "Iwate",
    "region": "Tohoku",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-24"
      }
    ],
    "image": "/sake-library/bottles/akabu-nakatsuka-junmai-daiginjo.svg",
    "rice": "Iwate Yuinochi",
    "polishingRatio": "45%",
    "abv": "15%",
    "flavorTags": [
      "Special Collaboration",
      "Blue Bottle",
      "Juicy Apple",
      "Refined"
    ],
    "description": "The third collaborative junmai daiginjo crafted personally between head brewer Ryunosuke Furudate and Yuta Nakatsuka at Akabu Shuzo in Morioka, Iwate. Milled to 45%, it shines with radiant orchard-apple and white-flower aromatics, vibrant youthful energy, and crystalline purity.",
    "pairings": "Sushi, white fish sashimi, grilled scallops, light starters"
  },
  {
    "slug": "aramasa-akane-kujaku-2024",
    "name": "Aramasa Akane Kujaku (Saikyo Hinotori Zukan)",
    "japaneseName": "新政 茜孔雀 最強陽乃鳥図鑑",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Kijoshu",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-28"
      }
    ],
    "image": "/sake-library/bottles/aramasa-akane-kujaku-2024.svg",
    "rice": "Akita Sake Rice",
    "polishingRatio": "60%",
    "abv": "13%",
    "flavorTags": [
      "Tropical Nectar",
      "Marmalade",
      "High Acidity",
      "Allocation"
    ],
    "description": "Reviving the historic 'Crimson Peacock' name from Aramasa's earliest kijoshu trials for the 2025 Special Bampukai collection. Replacing brewing water with sake during fermentation creates opulent waves of mango, orange marmalade, and honey, cut cleanly by vibrant lactic-citric tension.",
    "pairings": "Yakitori liver with tare, foie gras, fruit tarts, spicy fare"
  },
  {
    "slug": "aramasa-colors-cosmos-2024",
    "name": "Aramasa Colors Cosmos (Akizakura) 2024",
    "japaneseName": "新政 Colors 秋櫻 コスモス 二〇二四",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-28"
      }
    ],
    "image": "/sake-library/bottles/aramasa-colors-cosmos-2024.svg",
    "rice": "Kairyo Shinko (改良信交)",
    "polishingRatio": "55%",
    "abv": "13%",
    "flavorTags": [
      "Kairyo Shinko",
      "Silky & Floral",
      "Berry Hint",
      "Elegant"
    ],
    "description": "Crafted from Kairyo Shinko—Akita's first native sake rice, prized for its sleek, low-protein elegance. Fermented via kimoto in wooden vats, Cosmos glides across the palate with floral strawberry-pear nuances, satin smoothness, and a graceful, tangy finish.",
    "pairings": "Sashimi, poultry, lightly seasoned seasonal dishes"
  },
  {
    "slug": "aramasa-colors-earth-2024",
    "name": "Aramasa Colors Earth (Ubusuna) 2024",
    "japaneseName": "新政 Colors 産土 アース 二〇二四",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-28"
      }
    ],
    "image": "/sake-library/bottles/aramasa-colors-earth-2024.svg",
    "rice": "Kame no O (亀の尾)",
    "polishingRatio": "50%",
    "abv": "13%",
    "flavorTags": [
      "Kame no O",
      "Earthy Mineral",
      "Savory Bitterness",
      "Kioke"
    ],
    "description": "Brewed from legendary Meiji-era heirloom rice Kame no O grown pesticide-free in Akita and fermented in wooden kioke vats. Earth pairs bright citrus lift with Kame no O's unmistakable wild, mineral backbone, savory umami, and a sophisticated, grapefruit-pith finish.",
    "pairings": "Charcoal-grilled vegetables, soba, duck, wild game, oysters"
  },
  {
    "slug": "aramasa-colors-ecru-2023",
    "name": "Aramasa Colors Ecru (2023)",
    "japaneseName": "新政 Colors 生成 エクリュ 二〇二三",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Apr 2026",
        "date": "2026-04-23"
      }
    ],
    "image": "/sake-library/bottles/aramasa-colors-ecru-2023.svg",
    "rice": "Rikuu 132 (陸羽一三二號)",
    "polishingRatio": "55%",
    "abv": "13%",
    "flavorTags": [
      "Heirloom Rice",
      "Soft Citrus",
      "Gentle Umami",
      "Kimoto"
    ],
    "description": "The entry cornerstone of Aramasa's Colors terroir series, brewed with historic Rikuu 132 rice popularized by poet-agronomist Kenji Miyazawa. With extra bottle age from the 2023 vintage, its bright citrus-and-yogurt kimoto acidity settles into a calm, creamy, effortlessly drinkable harmony.",
    "pairings": "Everyday washoku, grilled fish, dashi-forward dishes, yakitori"
  },
  {
    "slug": "aramasa-colors-ecru-2024",
    "name": "Aramasa Colors Ecru (2024)",
    "japaneseName": "新政 Colors 生成 エクリュ 二〇二四",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Sep 2025",
        "date": "2025-09-05"
      }
    ],
    "image": "/sake-library/bottles/aramasa-colors-ecru-2024.svg",
    "rice": "Rikuu 132 (陸羽一三二號)",
    "polishingRatio": "55%",
    "abv": "13%",
    "flavorTags": [
      "Fresh Citrus",
      "Wooden-Vat Kimoto",
      "Light Body",
      "Clean"
    ],
    "description": "The fresh 2024 vintage of Aramasa's Rikuu 132 Colors bottling, fermented in cedar kioke vats with Yeast No. 6. Crisp notes of green apple, mandarin blossom, and gentle cultured cream dance across an airy 13%-ABV frame with a refreshing, dry snap.",
    "pairings": "Sashimi, dashi omelets, lightly grilled chicken, vegetables"
  },
  {
    "slug": "aramasa-colors-tangerine",
    "name": "Aramasa Colors Tangerine (Yamabuki)",
    "japaneseName": "新政 Colors タンジェリン 山吹",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-10"
      }
    ],
    "image": "/sake-library/bottles/aramasa-colors-tangerine.svg",
    "rice": "Gin no Sei (銀の精)",
    "polishingRatio": "50%",
    "abv": "13%",
    "flavorTags": [
      "Mandarin Peel",
      "Nakadori",
      "Kimoto",
      "Vibrant Acidity"
    ],
    "description": "Brewed from Akita heirloom strain Gin no Sei via traditional kimoto starter and wooden-vat fermentation, bottled here as a prized nakadori (middle-run press). True to its citrus namesake, it shines with bright mandarin zest, apricot-like juiciness, and taut kimoto acidity wrapped around a supple, rounded rice core.",
    "pairings": "Charcoal-grilled chicken, duck, citrus-dressed seafood"
  },
  {
    "slug": "aramasa-colors-viridian-2024",
    "name": "Aramasa Colors Viridian (2024)",
    "japaneseName": "新政 Colors 天鷲絨 ヴィリジアン 二〇二四",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Sep 2025",
        "date": "2025-09-05"
      }
    ],
    "image": "/sake-library/bottles/aramasa-colors-viridian-2024.svg",
    "rice": "Misato Nishiki (美郷錦)",
    "polishingRatio": "50%",
    "abv": "13%",
    "flavorTags": [
      "Full-Bodied",
      "Kioke Cedar",
      "Muscat & Herb",
      "Structured"
    ],
    "description": "The deepest, richest regular bottling in Aramasa's Colors lineup, crafted from Misato Nishiki—a cross of Yamada Nishiki and Miyama Nishiki—fermented in wooden kioke vats. Concentrated layers of white grape, subtle cedar spice, and generous umami are sculpted by firm kimoto acidity.",
    "pairings": "Roast pork, duck yakitori, grilled mushrooms, rich washoku"
  },
  {
    "slug": "aramasa-viridian-imadeya-2021",
    "name": "Aramasa Colors Viridian Bessen (IMADEYA 2021)",
    "japaneseName": "新政 Colors 天鷲絨 別撰 IMADEYA限定 2021",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-23"
      }
    ],
    "image": "/sake-library/bottles/aramasa-viridian-imadeya-2021.svg",
    "rice": "Misato Nishiki",
    "polishingRatio": "50%",
    "abv": "13%",
    "flavorTags": [
      "2021 Cellar Vintage",
      "IMADEYA Bessen",
      "Kioke Spice",
      "Layered"
    ],
    "description": "A special cellared 2021 'Bessen' selection of Aramasa's wooden-vat Viridian bottled exclusively for IMADEYA. Four years of cold maturation weave mellow honey, cedar spice, and dried orchard fruit into Misato Nishiki's structured frame while preserving thrilling kimoto acidity.",
    "pairings": "Aged fish sushi, grilled duck, mushrooms, kaiseki"
  },
  {
    "slug": "aramasa-gennotori-2024",
    "name": "Aramasa Gennotori (Saikyo Hinotori Zukan)",
    "japaneseName": "新政 玄乃鳥 最強陽乃鳥図鑑",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Kijoshu",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-28"
      }
    ],
    "image": "/sake-library/bottles/aramasa-gennotori-2024.svg",
    "rice": "Unpolished Akita Brown Rice (玄米)",
    "polishingRatio": "Unpolished Mash",
    "abv": "13%",
    "flavorTags": [
      "Brown-Rice Kijoshu",
      "Roasted Malt",
      "Caramel & Cream",
      "Meditative"
    ],
    "description": "An audacious experimental kijoshu from the 'Strongest Hinotori Encyclopedia' brewed using unpolished brown rice (genmai) in the mash. Full kimoto fermentation transforms the whole grain into velvety notes of roasted barley, café au lait, brown sugar, and dried fig balanced by bright acidity.",
    "pairings": "Charred meats, dark chocolate, aged cheeses, slow evening sipping"
  },
  {
    "slug": "aramasa-hinokotori-spark-2024",
    "name": "Aramasa Hinokotori Spark (2024)",
    "japaneseName": "新政 陽乃小鳥 スパーク 最強陽乃鳥図鑑",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Sparkling",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-27"
      }
    ],
    "image": "/sake-library/bottles/aramasa-hinokotori-spark-2024.svg",
    "rice": "Akita Sake Rice",
    "polishingRatio": "60%",
    "abv": "8%",
    "flavorTags": [
      "Sparkling Kijoshu",
      "8% ABV",
      "Disgorged",
      "Apricot Fizz"
    ],
    "description": "A technical marvel from the 'Strongest Hinotori Encyclopedia': a crystal-clear, bottle-fermented and disgorged sparkling kijoshu at just 8% ABV. Fine champagne-like bubbles lift delicate apricot, white peach, and citrus honey into an airy, refreshing, never-cloying sparkle.",
    "pairings": "Aperitif, fruit starters, delicate kaiseki courses, desserts"
  },
  {
    "slug": "aramasa-hinotori-oak-tachibana",
    "name": "Aramasa Hinotori Oak 'Tachibana' (2018)",
    "japaneseName": "新政 陽乃鳥 オーク樽貯蔵 橘 二〇一八",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Kijoshu",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-04"
      }
    ],
    "image": "/sake-library/bottles/aramasa-hinotori-oak-tachibana.svg",
    "rice": "Miyama Nishiki",
    "polishingRatio": "60%",
    "abv": "13%",
    "flavorTags": [
      "Oak Barrel Aged",
      "2018 Vintage",
      "Apricot & Vanilla",
      "Velvety"
    ],
    "description": "An ultra-rare cobalt-blue 'Tachibana' special bottling of 2018-vintage Hinotori kijoshu matured in oak barrels. Extended aging weaves warm vanilla, toasted oak spice, and caramelized honey into Hinotori's lush apricot-and-marmalade sweetness, kept remarkably poised by vivid natural acidity.",
    "pairings": "Foie gras, chicken liver mousse, roasted duck, blue cheese"
  },
  {
    "slug": "aramasa-hinotori-torishiki-2021",
    "name": "Aramasa Hinotori × Torishiki (2021)",
    "japaneseName": "新政 貴醸酒 陽乃鳥 鳥しき × 新政",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Kijoshu",
    "drinkDates": [
      {
        "label": "Mar 2024",
        "date": "2024-03-09"
      }
    ],
    "image": "/sake-library/bottles/aramasa-hinotori-torishiki-2021.svg",
    "rice": "Akita-grown Rice",
    "polishingRatio": "45% / 55%",
    "abv": "12%",
    "flavorTags": [
      "Torishiki Collaboration",
      "Bottle-Fermented Sparkle",
      "Cedar Nuance",
      "Medium Sweet"
    ],
    "description": "A special edition of Hinotori brewed for Torishiki, the Meguro yakitori institution, and built as a pairing sake for the counter. Aramasa rebuilt the rich, sweet kijoshu around bottle secondary fermentation, trapping fine yeast-derived CO2 and disgorging the lees away for a clear, crisp sparkle that cuts through the kijoshu sweetness, while a portion rested in wooden barrels adds a gentle cedar nuance over the honeyed fruit.",
    "pairings": "Yakitori with tare or shio, grilled chicken, Japanese cuisine"
  },
  {
    "slug": "aramasa-karura-2024",
    "name": "Aramasa Karura (Saikyo Hinotori Zukan)",
    "japaneseName": "新政 迦樓羅 最強陽乃鳥図鑑",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Kijoshu",
    "drinkDates": [
      {
        "label": "Sep 2025",
        "date": "2025-09-05"
      }
    ],
    "image": "/sake-library/bottles/aramasa-karura-2024.svg",
    "rice": "Akita Sake Rice (Rhizopus Mold)",
    "polishingRatio": "60%",
    "abv": "13%",
    "flavorTags": [
      "Rhizopus Mold",
      "Exotic Honey",
      "Spiced Apricot",
      "Experimental"
    ],
    "description": "From Aramasa's ultra-limited 'Strongest Hinotori Encyclopedia' allocation series, named after the mythical bird Garuda. Fermented using rare Rhizopus mold (kumonosukabi) in place of conventional Aspergillus koji, it yields an extraordinary, dense kijoshu of wildflower honey, exotic warm spice, dried apricot, and electric organic acidity.",
    "pairings": "Aged comté or blue cheese, spiced duck, pâté, enjoyed solo"
  },
  {
    "slug": "aramasa-murasaki-yatagarasu-eureka",
    "name": "Aramasa Murasaki Yatagarasu (EUREKA! Exclusive)",
    "japaneseName": "新政 紫八咫 袋吊り EUREKA!限定",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Kijoshu",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-28"
      }
    ],
    "image": "/sake-library/bottles/aramasa-murasaki-yatagarasu-eureka.svg",
    "rice": "Purple-Black Rice",
    "polishingRatio": "Fukurozuri Drip-Pressed",
    "abv": "13%",
    "flavorTags": [
      "House Exclusive",
      "Fukurozuri",
      "Wild Berry",
      "Velvety Kijoshu"
    ],
    "description": "An ultra-rare gravity drip-pressed (fukurozuri) raw bottle of Murasaki Yatagarasu—Aramasa's purple-rice kijoshu—bottled exclusively for Tokyo sake bar EUREKA!. Anthocyanin-rich grain imparts berry-compote aromatics, dense honeyed depth, and taut, wine-like acidity with an impossibly silky drip-pressed texture.",
    "pairings": "Smoked roe, squid-ink dishes, liver pâté, artisanal cheeses"
  },
  {
    "slug": "aramasa-nirugame-tachibana",
    "name": "Aramasa Nirugame 'Tachibana' (2019)",
    "japaneseName": "新政 涅槃龜 橘 二〇一九",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-04"
      }
    ],
    "image": "/sake-library/bottles/aramasa-nirugame-tachibana.svg",
    "rice": "Akita Sake Rice",
    "polishingRatio": "88%",
    "abv": "13%",
    "flavorTags": [
      "2019 Vintage",
      "Low-Polish Aged",
      "Nuts & Honey",
      "Savory"
    ],
    "description": "A special blue-bottle 'Tachibana' cellar release of 2019 Nirugame. Years of cold maturation transform its minimally polished grain intensity into a seamless tapestry of roasted hazelnut, golden honey, and deep savory umami, balanced by crisp kimoto acidity.",
    "pairings": "Charcoal-grilled offal, aged cheeses, rich kappo courses"
  },
  {
    "slug": "aramasa-no6-a-type-2025",
    "name": "Aramasa No.6 A-type (2025)",
    "japaneseName": "新政 No.6 A-type 二〇二五",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-04"
      }
    ],
    "image": "/sake-library/bottles/aramasa-no6-a-type-2025.svg",
    "rice": "Kairyo Shinko",
    "polishingRatio": "55%",
    "abv": "13%",
    "flavorTags": [
      "June 6 Limited",
      "Rich Sweetness",
      "Berry & Citrus",
      "Nama"
    ],
    "description": "Released annually on June 6 ('No.6 Day') in a crimson Namahage-emblem bottle, A-type merges the expressive acidity and concentrated sweetness of Aramasa's celebratory style. Vibrant notes of ripe strawberry, blood orange, and cultured cream cascade across a juicy, lightly effervescent raw palate.",
    "pairings": "Grilled chicken skin, duck breast, fruit-accented appetizers"
  },
  {
    "slug": "aramasa-no6-s-type-2024",
    "name": "Aramasa No.6 S-type (2024)",
    "japaneseName": "新政 No.6 S-type 二〇二四",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-28"
      }
    ],
    "image": "/sake-library/bottles/aramasa-no6-s-type-2024.svg",
    "rice": "Akita Sake Rice",
    "polishingRatio": "45%",
    "abv": "13%",
    "flavorTags": [
      "Superior Balance",
      "White Peach",
      "Crisp Lactic",
      "Nama"
    ],
    "description": "Standing for 'Superior,' S-type occupies the sweet spot of the unpasteurized No.6 triad—combining refined 45%-polish elegance with expressive mid-palate juiciness. Notes of white peach, muscat, and fresh yogurt flow smoothly into a lively, crystalline finish.",
    "pairings": "Squid, sushi, yakitori, French-inflected small plates"
  },
  {
    "slug": "aramasa-no6-x-type-2024",
    "name": "Aramasa No.6 X-type (2024)",
    "japaneseName": "新政 No.6 X-type 二〇二四",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-04"
      }
    ],
    "image": "/sake-library/bottles/aramasa-no6-x-type-2024.svg",
    "rice": "Akita-grown Sake Rice",
    "polishingRatio": "35%",
    "abv": "13%",
    "flavorTags": [
      "Delicate Citrus",
      "Lactic Purity",
      "Silky",
      "Nama"
    ],
    "description": "The 2024 vintage of Aramasa's benchmark unpasteurized flagship. With extra bottle rest under sub-zero storage, its lively green-apple and yogurt-like acidity knits seamlessly into a silky, rounded core of pure Akita rice sweetness with an ultra-clean finish.",
    "pairings": "Toriyaki courses, chicken sashimi/tataki, delicate seafood"
  },
  {
    "slug": "aramasa-no6-x-type-2025",
    "name": "Aramasa No.6 X-type (2025)",
    "japaneseName": "新政 No.6 X-type 二〇二五",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-10"
      }
    ],
    "image": "/sake-library/bottles/aramasa-no6-x-type-2025.svg",
    "rice": "Akita-grown Sake Rice",
    "polishingRatio": "35%",
    "abv": "13%",
    "flavorTags": [
      "White Peach",
      "Yogurt Acidity",
      "Crystalline",
      "Nama"
    ],
    "description": "The flagship 'eXcellent' expression of Aramasa's unpasteurized No.6 series, fermented solely with Kyokai Yeast No. 6 in temperature-controlled tanks. Highly polished Akita rice delivers transparent purity, bright lactic acidity reminiscent of fresh yogurt and citrus blossom, and a featherlight, juicy texture that finishes remarkably clean.",
    "pairings": "Yakitori, white fish sashimi, crudo, seasonal kaiseki"
  },
  {
    "slug": "aramasa-amagaeru-spark",
    "name": "Aramasa Private Lab Amagaeru Spark",
    "japaneseName": "新政 天蛙 スパーク",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Sparkling",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-04"
      }
    ],
    "image": "/sake-library/bottles/aramasa-amagaeru-spark.svg",
    "rice": "Akita Sake Komachi",
    "polishingRatio": "60%",
    "abv": "9%",
    "flavorTags": [
      "Low ABV",
      "Energetic Fizz",
      "Sweet-Tart",
      "Muscat"
    ],
    "description": "Named after the Japanese tree frog, Amagaeru is Aramasa's cult low-alcohol (8–10% ABV) in-bottle secondary-fermented sparkling sake. Energetic mousse carries delicate aromas of muscat grape, lychee, and yogurt into a featherlight, sweet-tart palate with an instantly refreshing finish.",
    "pairings": "Aperitif, light salads, fruit, delicate grilled dishes"
  },
  {
    "slug": "aramasa-amaneko-2025",
    "name": "Aramasa Private Lab Amaneko",
    "japaneseName": "新政 亜麻猫",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-10"
      }
    ],
    "image": "/sake-library/bottles/aramasa-amaneko-2025.svg",
    "rice": "Akita Sake Komachi",
    "polishingRatio": "60%",
    "abv": "13%",
    "flavorTags": [
      "White Koji",
      "Lemon Zest",
      "High Acidity",
      "Refreshing"
    ],
    "description": "From Aramasa's experimental Private Lab series, Amaneko incorporates citric-acid-producing white koji (shirokoji) historically used in shochu brewing alongside standard yellow koji. The result is an electrifying, wine-like streak of Meyer lemon and grapefruit acidity balanced by gentle rice sweetness and a razor-sharp finish.",
    "pairings": "Rich yakitori skewers, fried dishes, fatty fish, cheese"
  },
  {
    "slug": "aramasa-amaneko-spark",
    "name": "Aramasa Private Lab Amaneko Spark",
    "japaneseName": "新政 亜麻猫 スパーク",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Sparkling",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-04"
      }
    ],
    "image": "/sake-library/bottles/aramasa-amaneko-spark.svg",
    "rice": "Akita Sake Komachi",
    "polishingRatio": "60%",
    "abv": "12%",
    "flavorTags": [
      "Bottle-Fermented",
      "Citric Zing",
      "Grapefruit",
      "Dry Sparkle"
    ],
    "description": "The bottle-conditioned sparkling sibling of Amaneko, combining white-koji citric brightness with fine natural secondary fermentation bubbles. Crisp notes of yuzu, pink grapefruit, and green apple burst on the palate, finishing bone-dry and exhilaratingly refreshing like a grower champagne.",
    "pairings": "Oysters, fried chicken, rich skewers, aperitif"
  },
  {
    "slug": "aramasa-hinotori-2024",
    "name": "Aramasa Private Lab Hinotori",
    "japaneseName": "新政 陽乃鳥",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Kijoshu",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-10"
      }
    ],
    "image": "/sake-library/bottles/aramasa-hinotori-2024.svg",
    "rice": "Miyama Nishiki",
    "polishingRatio": "60%",
    "abv": "13%",
    "flavorTags": [
      "Iconic Kijoshu",
      "Ripe Apricot",
      "Honey & Citrus",
      "Kioke Kimoto"
    ],
    "description": "Named after Osamu Tezuka's Phoenix—symbolizing the 'rebirth' of finished sake added back into the fermenting mash in place of brewing water. Fermented via kimoto in wooden vats with Yeast No. 6, Hinotori pairs lush apricot, mango, and honeyed richness with electric citrus acidity for a shockingly fresh finish.",
    "pairings": "Yakitori tare skewers, chicken liver, spicy dishes, blue cheese"
  },
  {
    "slug": "aramasa-nirugame-80",
    "name": "Aramasa Private Lab Nirugame 80",
    "japaneseName": "新政 涅槃龜 ニルガメ 80",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-04"
      }
    ],
    "image": "/sake-library/bottles/aramasa-nirugame-80.svg",
    "rice": "Akita Sake Rice",
    "polishingRatio": "80%",
    "abv": "13%",
    "flavorTags": [
      "Low-Polish",
      "Savory Umami",
      "Crisp Acidity",
      "Cereals"
    ],
    "description": "Nirugame ('Nirvana Turtle') challenges conventional polishing dogma by milling away only 20% of the grain while applying precision daiginjo fermentation control. At 80% polish, it delivers rich, savory grain depth and gentle sweetness without roughness, lifted cleanly by Aramasa's bright kimoto acidity.",
    "pairings": "Charcoal-grilled meats, chicken liver, miso dishes, aged cheese"
  },
  {
    "slug": "aramasa-akita-sake-komachi",
    "name": "Aramasa Wonderful World of Sake Rice III",
    "japaneseName": "新政 素晴らしき酒米の世界 III あきた酒こまち",
    "producer": "Aramasa Shuzo",
    "producerJa": "新政酒造",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-10"
      }
    ],
    "image": "/sake-library/bottles/aramasa-akita-sake-komachi.svg",
    "rice": "Akita Sake Komachi",
    "polishingRatio": "55%",
    "abv": "13%",
    "flavorTags": [
      "Pure Grain Sweetness",
      "Lively Gas",
      "Silky",
      "Nama"
    ],
    "description": "A special allocation bottling isolating the pure character of Akita Sake Komachi rice in raw namazake form. It showcases the cultivar's hallmark transparent sweetness and tender, rounded mouthfeel, energized by gentle natural carbonation and Aramasa's crisp, citrusy Yeast No. 6 acidity.",
    "pairings": "Light sashimi, steamed shellfish, tofu, grilled vegetables"
  },
  {
    "slug": "fukuumi-yamadanishiki-hiire",
    "name": "Fukuumi Reiho Yamadanishiki Hiire",
    "japaneseName": "福海 山田錦 火入",
    "producer": "Fukuda Shuzo",
    "producerJa": "福田酒造",
    "prefecture": "Nagasaki",
    "region": "Kyushu",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-23"
      }
    ],
    "image": "/sake-library/bottles/fukuumi-yamadanishiki-hiire.svg",
    "rice": "Yamada Nishiki",
    "polishingRatio": "Unclassified",
    "abv": "14%",
    "flavorTags": [
      "Coastal Minerality",
      "Micro-Spritz",
      "Crisp Apple",
      "Seafood Sake"
    ],
    "description": "Brewed at Japan's westernmost tip in Hirado, Nagasaki with a philosophy inspired by coastal winds and ocean currents. Bottle-pasteurized immediately to trap a gentle sea-spray prickle on the tongue, it balances fresh apple-apricot lift with soft Yamada Nishiki umami and saline minerality.",
    "pairings": "Sushi, white fish carpaccio, oysters, shellfish"
  },
  {
    "slug": "kangiku-ruri-lapis-lazuli",
    "name": "Fusanokankiku Ruri -Lapis Lazuli- 50",
    "japaneseName": "總乃寒菊 瑠璃 -Lapis Lazuli- 五百万石50",
    "producer": "Kankiku Meijo",
    "producerJa": "寒菊銘醸",
    "prefecture": "Chiba",
    "region": "Kanto",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Apr 2026",
        "date": "2026-04-04"
      }
    ],
    "image": "/sake-library/bottles/kangiku-ruri-lapis-lazuli.svg",
    "rice": "Chiba Gohyakumangoku",
    "polishingRatio": "50%",
    "abv": "15%",
    "flavorTags": [
      "Micro-Sparkle",
      "Green Apple",
      "Coastal Crispness",
      "Limited"
    ],
    "description": "A limited jewel-toned release from coastal Kujukuri brewery Kankiku Meijo using 100% Chiba-grown Gohyakumangoku milled to 50%. Direct-drawn low-temperature fermentation preserves lively micro-bubbles alongside fresh pear and crisp apple aromatics, juicy mid-palate sweetness, and a mineral-clean finish.",
    "pairings": "Raw oysters, white fish crudo, shellfish, soft cheeses"
  },
  {
    "slug": "harukasumi-chestnut-red",
    "name": "Harukasumi Chestnut Label Red (No.6 Yeast)",
    "japaneseName": "春霞 栗ラベル赤 純米吟醸",
    "producer": "Kuribayashi Shuzoten",
    "producerJa": "栗林酒造店",
    "prefecture": "Akita",
    "region": "Tohoku",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-03"
      }
    ],
    "image": "/sake-library/bottles/harukasumi-chestnut-red.svg",
    "rice": "Misato Nishiki",
    "polishingRatio": "55%",
    "abv": "16%",
    "flavorTags": [
      "Misato Nishiki",
      "Yeast No. 6",
      "Gentle Apple",
      "Food Sake"
    ],
    "description": "Kuribayashi Shuzoten's beloved autumn-hued chestnut label, brewed in Misato, Akita with local Misato Nishiki rice and Kyokai Yeast No. 6. Designed specifically as a serene mealtime companion, it balances calm orchard-apple aromatics with rounded, savory umami and gentle acidity.",
    "pairings": "Simmered dishes, grilled seasonal fish, mushrooms, yakitori"
  },
  {
    "slug": "hidakami-nakadori-hyotan",
    "name": "Hidakami Nakadori Junmai Daiginjo (Gourd Bottle)",
    "japaneseName": "日高見 中取り純米大吟醸 瓢箪ボトル",
    "producer": "Hirako Shoten",
    "producerJa": "平孝酒造",
    "prefecture": "Miyagi",
    "region": "Tohoku",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-23"
      }
    ],
    "image": "/sake-library/bottles/hidakami-nakadori-hyotan.svg",
    "rice": "Hyogo Yamada Nishiki",
    "polishingRatio": "40%",
    "abv": "16%",
    "flavorTags": [
      "Sushi Specialist",
      "Gourd Bottle",
      "Subtle Melon",
      "Supple & Dry"
    ],
    "description": "Presented in Hirako Shoten's signature black gourd (hyotan) bottle from port town Ishinomaki, Miyagi. Brewed under the motto 'what pairs with fish, pairs with sushi,' this nakadori junmai daiginjo offers poised melon fragrance, supple mid-palate poise, and a clean cut that elevates delicate raw seafood without overpowering it.",
    "pairings": "Edomae sushi, tuna, sea urchin, shellfish"
  },
  {
    "slug": "hiran-hatena-2025",
    "name": "HIRAN ? (Hatena) 2025 Ni",
    "japaneseName": "飛鸞 ?（ハテナ）2025 弐",
    "producer": "Mori Shuzojo",
    "producerJa": "森酒造場",
    "prefecture": "Nagasaki",
    "region": "Kyushu",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-24"
      }
    ],
    "image": "/sake-library/bottles/hiran-hatena-2025.svg",
    "rice": "Undisclosed Mystery Spec",
    "polishingRatio": "Undisclosed",
    "abv": "14%",
    "flavorTags": [
      "Blind-Tasting Edition",
      "Zesty Citrus",
      "Juicy Peach",
      "Playful"
    ],
    "description": "An interactive 'mystery-spec' release from island brewery Mori Shuzojo in Hirado, Nagasaki where rice variety, polishing ratio, and yeast are concealed behind a QR blind-tasting challenge. Lively micro-effervescence lifts bright lemon-lime zest and juicy white peach over Hiran's signature kimoto-driven succulence.",
    "pairings": "Coastal seafood, sashimi, grilled chicken, interactive flights"
  },
  {
    "slug": "hououbiden-nikko-kimoto",
    "name": "Hououbiden NIKKO Yumesasara Kimoto",
    "japaneseName": "鳳凰美田 NIKKO 夢ささら 生酛純米吟醸",
    "producer": "Kobayashi Shuzo",
    "producerJa": "小林酒造",
    "prefecture": "Tochigi",
    "region": "Kanto",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-03"
      }
    ],
    "image": "/sake-library/bottles/hououbiden-nikko-kimoto.svg",
    "rice": "Nikko Yumesasara",
    "polishingRatio": "55%",
    "abv": "16%",
    "flavorTags": [
      "Muscat & La France",
      "Kimoto",
      "Mountain Water",
      "Velvety"
    ],
    "description": "A terroir tribute to sacred Nikko, brewed with Tochigi-developed Yumesasara rice, ultra-soft Nikko snowmelt water, and traditional kimoto fermentation. Refined aromas of muscat grape and La France pear glide across a velvety, translucent palate framed by clean kimoto acidity.",
    "pairings": "Yuba (tofu skin), trout, sashimi, delicate seasonal washoku"
  },
  {
    "slug": "houraisen-ku",
    "name": "Houraisen 'Ku' Junmai Daiginjo",
    "japaneseName": "蓬莱泉 空 純米大吟醸",
    "producer": "Sekiya Brewery",
    "producerJa": "関谷醸造",
    "prefecture": "Aichi",
    "region": "Chubu",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Nov 2025",
        "date": "2025-11-07"
      }
    ],
    "image": "/sake-library/bottles/houraisen-ku.svg",
    "rice": "Yamada Nishiki",
    "polishingRatio": "40%",
    "abv": "15%",
    "flavorTags": [
      "1-Year Matured",
      "Red Apple & Pear",
      "Silky",
      "Graceful"
    ],
    "description": "Matured slowly for a full year at low temperature in the mountain air of Okumikawa, Aichi before release. Meaning 'Sky,' Ku opens quietly into an aristocratic bouquet of ripe red apple, white melon, and acacia blossom, delivering a rounded, silky Yamada Nishiki palate and a serene, lingering finish.",
    "pairings": "White fish sashimi, snow crab, scallops, refined kaiseki"
  },
  {
    "slug": "imayotsukasa-junmai-ginjo-aki",
    "name": "Imayo Tsukasa Junmai Ginjo 'AKI'",
    "japaneseName": "今代司 純米吟醸 AKI",
    "producer": "Imayo Tsukasa Shuzo",
    "producerJa": "今代司酒造",
    "prefecture": "Niigata",
    "region": "Chubu",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-26"
      }
    ],
    "image": "/sake-library/bottles/imayotsukasa-junmai-ginjo-aki.svg",
    "rice": "Niigata Gohyakumangoku",
    "polishingRatio": "55%",
    "abv": "15%",
    "flavorTags": [
      "100% Junmai Brewery",
      "Mellow Pear",
      "Autumnal Umami",
      "Dry"
    ],
    "description": "An autumn-release owl-label junmai ginjo from historic Niigata City all-junmai brewery Imayo Tsukasa (founded 1767). Resting over summer rounds out its crisp snow-country frame into mellow Asian pear aromatics, calm savory depth, and a smooth, dry finish.",
    "pairings": "Grilled autumn salmon, mushrooms, roasted nuts, yakitori"
  },
  {
    "slug": "jikon-hakutsuru-nishiki-hiire",
    "name": "Jikon Junmai Daiginjo Hakutsuru Nishiki",
    "japaneseName": "而今 純米大吟醸 白鶴錦 火入",
    "producer": "Kiyasho Shuzo",
    "producerJa": "木屋正酒造",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-24"
      }
    ],
    "image": "/sake-library/bottles/jikon-hakutsuru-nishiki-hiire.svg",
    "rice": "Hakutsuru Nishiki",
    "polishingRatio": "45%",
    "abv": "15.5%",
    "flavorTags": [
      "Sibling of Yamada Nishiki",
      "Graceful Peach",
      "Silky",
      "Refined"
    ],
    "description": "Brewed with rare Hakutsuru Nishiki—the full genetic sibling of Yamada Nishiki—polished to 45%. Compared to Yamada Nishiki, it expresses an even brighter, higher-toned floral grace alongside ripe white peach, translucent sweetness, and a sculpted, satin finish.",
    "pairings": "Fine sushi, fluke sashimi, steamed crab, kappo dishes"
  },
  {
    "slug": "jikon-nabari-junmai-daiginjo",
    "name": "Jikon Junmai Daiginjo Nabari",
    "japaneseName": "而今 純米大吟醸 名張",
    "producer": "Kiyasho Shuzo",
    "producerJa": "木屋正酒造",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "May 2025",
        "date": "2025-05-26"
      }
    ],
    "image": "/sake-library/bottles/jikon-nabari-junmai-daiginjo.svg",
    "rice": "Nabari-grown Yamada Nishiki",
    "polishingRatio": "40%",
    "abv": "15.5%",
    "flavorTags": [
      "Home Terroir Flagship",
      "White Peach & Melon",
      "Crystalline",
      "Regal"
    ],
    "description": "Kiyasho Shuzo's flagship local-terroir pinnacle, brewed exclusively with Yamada Nishiki cultivated in their hometown of Nabari, Mie and milled to 40%. Luminous aromas of white peach, muscat, and Asian pear unfold over a seamless, jewel-like palate of sweet umami and vibrant acidity.",
    "pairings": "Tuna toro, lobster, fine kaiseki, enjoyed chilled in wine glass"
  },
  {
    "slug": "jikon-tokuto-omachi",
    "name": "Jikon Junmai Daiginjo Tokuto Omachi",
    "japaneseName": "而今 純米大吟醸 特等雄町",
    "producer": "Kiyasho Shuzo",
    "producerJa": "木屋正酒造",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-09"
      }
    ],
    "image": "/sake-library/bottles/jikon-tokuto-omachi.svg",
    "rice": "Special-Grade Okayama Omachi",
    "polishingRatio": "40%",
    "abv": "15.5%",
    "flavorTags": [
      "Lush Melon",
      "Velvety Umami",
      "Layered",
      "Balanced Acidity"
    ],
    "description": "One of Kiyasho Shuzo's crown-jewel releases, crafted exclusively from rare Tokuto (Special-Grade) Omachi rice milled to 40%. It marries Jikon's signature juicy muscat-and-melon aromatics with the broad, opulent mid-palate richness of heirloom Omachi, pulled taut by bright acidity so every sip stays poised and crystalline.",
    "pairings": "Tuna sashimi, wagyu tataki, lobster, refined washoku"
  },
  {
    "slug": "jikon-asahi-hiire-2024",
    "name": "Jikon Junmai Ginjo Asahi Hiire",
    "japaneseName": "而今 純米吟醸 朝日 火入",
    "producer": "Kiyasho Shuzo",
    "producerJa": "木屋正酒造",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-27"
      }
    ],
    "image": "/sake-library/bottles/jikon-asahi-hiire-2024.svg",
    "rice": "Okayama Asahi",
    "polishingRatio": "50%",
    "abv": "15.5%",
    "flavorTags": [
      "Heirloom Table Rice",
      "Crisp Umami",
      "White Peach",
      "Clean"
    ],
    "description": "Brewed with Okayama's prized heritage culinary rice Asahi—ancestor to Koshihikari and Sasanishiki. It pairs Jikon's luminous orchard-fruit aromatics with Asahi's clean, savory rice sweetness and a brisk, transparent finish made for sushi and kappo dining.",
    "pairings": "Edomae sushi, white fish nigiri, grilled seasonal vegetables"
  },
  {
    "slug": "jikon-hattan-nishiki-2025",
    "name": "Jikon Junmai Ginjo Hattan Nishiki Hiire",
    "japaneseName": "而今 純米吟醸 八反錦 火入",
    "producer": "Kiyasho Shuzo",
    "producerJa": "木屋正酒造",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-03"
      }
    ],
    "image": "/sake-library/bottles/jikon-hattan-nishiki-2025.svg",
    "rice": "Hiroshima Hattan Nishiki",
    "polishingRatio": "55%",
    "abv": "15.5%",
    "flavorTags": [
      "Crisp Citrus",
      "Juicy Umami",
      "Brisk Finish",
      "Balanced"
    ],
    "description": "Brewed with Hiroshima's classic Hattan Nishiki rice, this expression highlights the brisker, more linear side of Jikon. Fresh aromas of green apple, white grapefruit, and melon lead into a bright, juicy entry that snaps quickly into a clean, dry, food-friendly finish.",
    "pairings": "Sashimi, grilled fish, seasonal tempura, izakaya fare"
  },
  {
    "slug": "jikon-senbon-nishiki-hiire",
    "name": "Jikon Junmai Ginjo Senbon Nishiki Hiire",
    "japaneseName": "而今 純米吟醸 千本錦 火入",
    "producer": "Kiyasho Shuzo",
    "producerJa": "木屋正酒造",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-26"
      }
    ],
    "image": "/sake-library/bottles/jikon-senbon-nishiki-hiire.svg",
    "rice": "Hiroshima Senbon Nishiki",
    "polishingRatio": "55%",
    "abv": "15.5%",
    "flavorTags": [
      "Lychee & Melon",
      "Soft Sweetness",
      "Harmonious",
      "Silky"
    ],
    "description": "Crafted with Hiroshima's Senbon Nishiki rice, delivering one of the most charming, floral-fruited profiles in Jikon's seasonal ginjo series. Gentle lychee, white peach, and melon notes wrap around a soft, supple core of umami with pinpoint acidity.",
    "pairings": "Steamed fish, shrimp, sashimi, delicate izakaya dishes"
  },
  {
    "slug": "jikon-tokubetsu-junmai-hiire",
    "name": "Jikon Tokubetsu Junmai Hiire",
    "japaneseName": "而今 特別純米 火入",
    "producer": "Kiyasho Shuzo",
    "producerJa": "木屋正酒造",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Tokubetsu Junmai",
    "drinkDates": [
      {
        "label": "Nov 2025",
        "date": "2025-11-21"
      }
    ],
    "image": "/sake-library/bottles/jikon-tokubetsu-junmai-hiire.svg",
    "rice": "Gohyakumangoku / Yamada Nishiki",
    "polishingRatio": "60%",
    "abv": "15.5%",
    "flavorTags": [
      "Signature Balance",
      "Juicy Melon",
      "Bright Acidity",
      "Versatile"
    ],
    "description": "The bottle that launched Jikon's nationwide cult following—and still the purest expression of brewer Tadaaki Onishi's philosophy of 'living fully in the present moment.' Lush orchard fruit sweetness and savory rice umami lock in seamless tension with vivid, mouthwatering acidity.",
    "pairings": "Izakaya classics, yakitori, sashimi, pork dishes"
  },
  {
    "slug": "juyondai-nakadori-chogoku",
    "name": "Juyondai Nakadori Chogoku",
    "japaneseName": "十四代 中取り超極",
    "producer": "Takagi Shuzo",
    "producerJa": "高木酒造",
    "prefecture": "Yamagata",
    "region": "Tohoku",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-04"
      }
    ],
    "image": "/sake-library/bottles/juyondai-nakadori-chogoku.svg",
    "rice": "Hyogo Special-A Yamada Nishiki",
    "polishingRatio": "35%",
    "abv": "15%",
    "flavorTags": [
      "Muscat Grape",
      "Weightless Silk",
      "Nakadori",
      "Luminous"
    ],
    "description": "Selected strictly from the most vibrant middle-run press (nakadori) of Takagi Shuzo's 35%-milled Special-A Yamada Nishiki daiginjo mash. Formerly known as Chotokusen, Chogoku embodies Juyondai's pinnacle grace: radiant aromas of Shine Muscat, white peach, and acacia honey over a weightless, satin palate that vanishes without a trace of heaviness.",
    "pairings": "Omakase sushi, white fish sashimi, steamed abalone, matsutake"
  },
  {
    "slug": "juyondai-ryu-no-otoshigo-daigokujo",
    "name": "Juyondai Ryu no Otoshigo Daigokujo Nama",
    "japaneseName": "十四代 龍の落とし子 大極上生",
    "producer": "Takagi Shuzo",
    "producerJa": "高木酒造",
    "prefecture": "Yamagata",
    "region": "Tohoku",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Jul 2026",
        "date": "2026-07-01"
      }
    ],
    "image": "/sake-library/bottles/juyondai-ryu-no-otoshigo-daigokujo.svg",
    "rice": "Ryu no Otoshigo (龍の落とし子)",
    "polishingRatio": "35%",
    "abv": "15%",
    "flavorTags": [
      "Proprietary Rice",
      "Lush Melon",
      "Silk Texture",
      "Nama"
    ],
    "description": "Crafted from Ryu no Otoshigo ('Dragon's Child'), the celebrated sake rice bred by Takagi Shuzo himself from Yamada Nishiki and Miyama Nishiki parents. Bottled unpasteurized at 35% polish, it exudes intoxicating aromas of crown melon, white peach, and pear with a dew-fresh, nectar-like silkiness and effortless balance.",
    "pairings": "High-end sushi omakase, white fish sashimi, crab, scallop"
  },
  {
    "slug": "kakurei-junmai-ginjo-aiyama",
    "name": "Kakurei Junmai Ginjo Aiyama",
    "japaneseName": "鶴齢 純米吟醸 愛山",
    "producer": "Aoki Shuzo",
    "producerJa": "青木酒造",
    "prefecture": "Niigata",
    "region": "Chubu",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-03"
      }
    ],
    "image": "/sake-library/bottles/kakurei-junmai-ginjo-aiyama.svg",
    "rice": "Aiyama",
    "polishingRatio": "55%",
    "abv": "16%",
    "flavorTags": [
      "Ripe Berry",
      "Rich Rice Umami",
      "Snow-Country Crisp",
      "Plush"
    ],
    "description": "From 300-year-old snow-country brewery Aoki Shuzo in Uonuma, Niigata, pairing prized Aiyama rice with ultra-soft Mt. Makihata snowmelt. Unlike typical austere Niigata dry sakes, Kakurei embraces Aiyama's lush cherry-and-plum sweetness and supple umami before finishing cleanly.",
    "pairings": "Braised pork, duck, fatty sashimi, miso-glazed fish"
  },
  {
    "slug": "kenshin-junmai-ginjo-yusuzumi",
    "name": "Kenshin Junmai Ginjo Yusuzumi",
    "japaneseName": "謙信 純米吟醸 夕涼み",
    "producer": "Ikedaya Shuzo",
    "producerJa": "池田屋酒造",
    "prefecture": "Niigata",
    "region": "Chubu",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-03"
      }
    ],
    "image": "/sake-library/bottles/kenshin-junmai-ginjo-yusuzumi.svg",
    "rice": "Gohyakumangoku / Koshiibuki",
    "polishingRatio": "55%",
    "abv": "15%",
    "flavorTags": [
      "Evening Breeze",
      "Melon & Pear",
      "Light & Crisp",
      "Summer"
    ],
    "description": "A seasonal 'Evening Cool' summer junmai ginjo from Itoigawa, Niigata. Brewed with soft mountain water, it offers gentle aromas of chilled honeydew and white pear, a refreshing, medium-light body with soft rice sweetness, and a clean, cooling finish.",
    "pairings": "Chilled tofu, white fish sashimi, summer vegetables, edamame"
  },
  {
    "slug": "kokuryu-awa-hane",
    "name": "Kokuryu AWA × Space Brothers 'Hane'",
    "japaneseName": "黒龍 AWA × 宇宙兄弟 跳",
    "producer": "Kokuryu Shuzo",
    "producerJa": "黒龍酒造",
    "prefecture": "Fukui",
    "region": "Chubu",
    "sakeType": "Sparkling",
    "drinkDates": [
      {
        "label": "Sep 2026",
        "date": "2026-09-24"
      }
    ],
    "image": "/sake-library/bottles/kokuryu-awa-hane.svg",
    "rice": "Yamada Nishiki",
    "polishingRatio": "50%",
    "abv": "14%",
    "flavorTags": [
      "Fine Bubbles",
      "Honeyed Apple",
      "Toasted Brioche",
      "Crisp"
    ],
    "description": "Crafted via secondary in-bottle fermentation to celebrate the Space Brothers 2026 lunar landing milestone. Fine, persistent pinpoint bubbles lift aromas of honeyed red apple, toasted biscuit, and subtle white pepper, leading into a bone-dry, creamy mid-palate with refined rice umami and a brisk mineral close.",
    "pairings": "Oysters, tempura, scallops, light appetizers"
  },
  {
    "slug": "kokuryu-assemblage-ato",
    "name": "Kokuryu × Space Brothers Assemblage 'Ato'",
    "japaneseName": "黒龍 × 宇宙兄弟 Assemblage 跡",
    "producer": "Kokuryu Shuzo",
    "producerJa": "黒龍酒造",
    "prefecture": "Fukui",
    "region": "Chubu",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Sep 2026",
        "date": "2026-09-24"
      }
    ],
    "image": "/sake-library/bottles/kokuryu-assemblage-ato.svg",
    "rice": "Hyogo Yamada Nishiki",
    "polishingRatio": "Multi-vintage blend",
    "abv": "16%",
    "flavorTags": [
      "Aged Depth",
      "Orchard Fruit",
      "Silky",
      "Complex"
    ],
    "description": "A commemorative multi-vintage assemblage blending four milestone vintages from Kokuryu's cellar—including a rare 20-year-aged 2006 reserve alongside vibrant 2021, 2025, and freshly pressed 2026 lots. It layers delicate white-fruit aromatics over mellow matured umami, unfolding with Kokuryu's signature crystalline smoothness and a long, resonant finish.",
    "pairings": "Sashimi, grilled white fish, agedashi tofu, delicate kappo dishes"
  },
  {
    "slug": "mutsu-hassen-hojun-chokara",
    "name": "Mutsu Hassen Hojun Chokara",
    "japaneseName": "陸奥八仙 芳醇超辛 純米",
    "producer": "Hachinohe Shuzo",
    "producerJa": "八戸酒造",
    "prefecture": "Aomori",
    "region": "Tohoku",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-03"
      }
    ],
    "image": "/sake-library/bottles/mutsu-hassen-hojun-chokara.svg",
    "rice": "Aomori Hanafubuki / Masshigura",
    "polishingRatio": "60%–65%",
    "abv": "16%",
    "flavorTags": [
      "Aromatic Extra-Dry",
      "Crisp Apple",
      "Sharp Finish",
      "Seafood"
    ],
    "description": "An inventive 'richly aromatic extra-dry' junmai from coastal Hachinohe, Aomori. Unlike muted traditional dry sakes, it opens with Mutsu Hassen's signature bright apple-and-pear ginjo lift on the nose before cutting across the palate with razor-sharp dryness and maritime clarity.",
    "pairings": "Squid sashimi, shellfish, salt-grilled fish, tempura"
  },
  {
    "slug": "nabeshima-classic-yoshikawa",
    "name": "Nabeshima Classic Yoshikawa Yamadanishiki",
    "japaneseName": "鍋島 Classic 吉川産山田錦",
    "producer": "Fukuchiyo Shuzo",
    "producerJa": "富久千代酒造",
    "prefecture": "Saga",
    "region": "Kyushu",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-08"
      }
    ],
    "image": "/sake-library/bottles/nabeshima-classic-yoshikawa.svg",
    "rice": "Special-A Yoshikawa Yamada Nishiki",
    "polishingRatio": "40%",
    "abv": "16%",
    "flavorTags": [
      "Ripe Melon",
      "Plush Umami",
      "Polished",
      "Harmonious"
    ],
    "description": "A prestigious Special-A terroir bottling from Saga's revered Nabeshima label using premier Yoshikawa-grown Yamada Nishiki. Lush aromatics of cantaloupe, white blossom, and Asian pear meet a richly textured, velvety mid-palate with pinpoint acidity and a poised, dry tail.",
    "pairings": "Sea bream sashimi, crab, tempura, kaiseki courses"
  },
  {
    "slug": "nichinichi-yamadanishiki",
    "name": "Nichi Nichi Yamadanishiki (5th Season)",
    "japaneseName": "日日 山田錦 第五酒造期",
    "producer": "Nichi Nichi Jozo",
    "producerJa": "日々醸造",
    "prefecture": "Kyoto",
    "region": "Kansai",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-08"
      }
    ],
    "image": "/sake-library/bottles/nichinichi-yamadanishiki.svg",
    "rice": "Tojo Yoneda Yamada Nishiki",
    "polishingRatio": "Undisclosed",
    "abv": "11%",
    "flavorTags": [
      "Micro-Effervescence",
      "European Pear",
      "Low ABV",
      "Silky"
    ],
    "description": "Brewed in Fushimi, Kyoto by Matsumoto Nichinichi-jozo using prized Yoneda-district Yamada Nishiki at an effortlessly drinkable 11% ABV. Delicate pinpoint bubbles carry notes of European pear, white peach, and soft kimoto creaminess into a satin-textured palate framed by mineral freshness.",
    "pairings": "Yakitori, butter-sautéed scallops, Kyoto kaiseki, white fish"
  },
  {
    "slug": "noguchi-naohiko-yamahai-aiyama-2019",
    "name": "Noguchi Naohiko Yamahai Aiyama (2019)",
    "japaneseName": "農口尚彦研究所 山廃愛山 無濾過生原酒 2019",
    "producer": "Noguchi Naohiko Sake Institute",
    "producerJa": "農口尚彦研究所",
    "prefecture": "Ishikawa",
    "region": "Chubu",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-23"
      }
    ],
    "image": "/sake-library/bottles/noguchi-naohiko-yamahai-aiyama-2019.svg",
    "rice": "Hyogo Aiyama",
    "polishingRatio": "55%",
    "abv": "18%",
    "flavorTags": [
      "God of Sake Brewing",
      "2019 Vintage",
      "Yamahai Depth",
      "Rich Umami"
    ],
    "description": "Crafted by legendary master toji Naohiko Noguchi—revered as the 'God of Sake Brewing'—in Komatsu, Ishikawa. Vintage 2019 yamahai fermentation unlocks Aiyama's deepest register: layered plum, ripe fig, and creamy lactic richness backed by commanding structure and a majestic, savory finish.",
    "pairings": "Wagyu beef, duck, eel, rich aged dishes, omakase courses"
  },
  {
    "slug": "sara-yoi-no-kaze",
    "name": "Sara Yoi no Kaze Muroka Nama Genshu",
    "japaneseName": "彩來 宵の風 純米吟醸 無ろ過生原酒",
    "producer": "Kitanishi Shuzo",
    "producerJa": "北西酒造",
    "prefecture": "Saitama",
    "region": "Kanto",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-26"
      }
    ],
    "image": "/sake-library/bottles/sara-yoi-no-kaze.svg",
    "rice": "Domestic Sake Rice",
    "polishingRatio": "50%",
    "abv": "16%",
    "flavorTags": [
      "Muscat & Pineapple",
      "Unfiltered Raw",
      "Zesty Acidity",
      "Vibrant"
    ],
    "description": "A limited late-summer release ('Evening Breeze') from Ageo, Saitama's Kitanishi Shuzo. Bursting with fresh muscat grape and ripe pineapple aromatics, its plush, unfiltered raw sweetness is immediately cut by Sara's signature electric acidity for a bright, refreshing close.",
    "pairings": "Sashimi, fruit caprese, shellfish, summer small plates"
  },
  {
    "slug": "seikyo-maboroshi-junmai-ginjo",
    "name": "Seikyo Maboroshi Junmai Ginjo",
    "japaneseName": "誠鏡 幻 純米吟醸",
    "producer": "Nakao Jozo",
    "producerJa": "中尾醸造",
    "prefecture": "Hiroshima",
    "region": "Chugoku",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Feb 2025",
        "date": "2025-02-07"
      }
    ],
    "image": "/sake-library/bottles/seikyo-maboroshi-junmai-ginjo.svg",
    "rice": "Hattan Nishiki / Yamada Nishiki",
    "polishingRatio": "55%",
    "abv": "15%",
    "flavorTags": [
      "Apple Yeast",
      "Soft Hiroshima Water",
      "Mellow Pear",
      "Smooth"
    ],
    "description": "Brewed in coastal Takehara, Hiroshima using proprietary apple-skin yeast isolated by Nakao Jozo in the 1940s. Soft Seto Inland Sea groundwater and gentle apple-flower ester aromatics yield a calm, rounded, silky junmai ginjo with delicate orchard sweetness and a clean finish.",
    "pairings": "Hiroshima oysters, steamed white fish, sashimi, light washoku"
  },
  {
    "slug": "senkin-unkaku",
    "name": "Senkin Unkaku",
    "japaneseName": "仙禽 雲鶴",
    "producer": "Senkin",
    "producerJa": "せんきん",
    "prefecture": "Tochigi",
    "region": "Kanto",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-09"
      }
    ],
    "image": "/sake-library/bottles/senkin-unkaku.svg",
    "rice": "Domaine Sakura Yamada Nishiki",
    "polishingRatio": "35%–50% Assemblage",
    "abv": "15%",
    "flavorTags": [
      "Assemblage",
      "White Peach",
      "Elegant Acidity",
      "Floral"
    ],
    "description": "Named 'Crane in the Clouds,' Unkaku is Senkin's pinnacle assemblage blending multiple high-polish kimoto lots grown on the same underground water vein as the brewery in Sakura, Tochigi. Aromas of ripe white peach, green apple, and white flowers glide across a sweet-tart, Riesling-like palate with graceful length.",
    "pairings": "Scallop carpaccio, white fish nigiri, French-Japanese cuisine"
  },
  {
    "slug": "sharaku-junmai-ginjo-sakemirai",
    "name": "Sharaku Junmai Ginjo Sakemirai",
    "japaneseName": "寫樂 純米吟醸 酒未来",
    "producer": "Miyaizumi Meijo",
    "producerJa": "宮泉銘醸",
    "prefecture": "Fukushima",
    "region": "Tohoku",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-26"
      }
    ],
    "image": "/sake-library/bottles/sharaku-junmai-ginjo-sakemirai.svg",
    "rice": "Sakemirai (酒未来)",
    "polishingRatio": "50%",
    "abv": "16%",
    "flavorTags": [
      "Sakemirai Rice",
      "Juicy Melon",
      "Rounded Umami",
      "Clean Cut"
    ],
    "description": "Brewed in Aizu-Wakamatsu, Fukushima using Takagi Shuzo's coveted Sakemirai ('Future of Sake') rice cultivar. It opens with calm, alluring melon and banana-blossom aromatics, swells with Sakemirai's signature glossy sweetness and umami, and tapers off with crisp Aizu clarity.",
    "pairings": "Fatty tuna, yakitori, roast pork, seasonal sashimi"
  },
  {
    "slug": "tenbi-tokubetsu-junmai-lite",
    "name": "Tenbi Tokubetsu Junmai 'Lite'",
    "japaneseName": "天美 特別純米 Lite",
    "producer": "Choshu Shuzo",
    "producerJa": "長州酒造",
    "prefecture": "Yamaguchi",
    "region": "Chugoku",
    "sakeType": "Tokubetsu Junmai",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-26"
      }
    ],
    "image": "/sake-library/bottles/tenbi-tokubetsu-junmai-lite.svg",
    "rice": "Yamada Nishiki",
    "polishingRatio": "60%",
    "abv": "13%",
    "flavorTags": [
      "13% ABV",
      "White Grape",
      "Featherlight",
      "Crisp Acidity"
    ],
    "description": "A low-alcohol (13% ABV) seasonal expression of toji Miki Fujioka's acclaimed Tenbi from Shimonoseki, Yamaguchi. Bright white-grape and green-pear aromatics glide over a soft, featherlight palate where delicate sweetness and brisk malic acidity finish crisp and clean.",
    "pairings": "Yakitori, poultry, lightly fried seafood, warm-weather fare"
  },
  {
    "slug": "tenbu-junmai-daiginjo",
    "name": "Tenbu Junmai Daiginjo",
    "japaneseName": "天賦 純米大吟醸",
    "producer": "Nishi Shuzo",
    "producerJa": "西酒造",
    "prefecture": "Kagoshima",
    "region": "Kyushu",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-27"
      }
    ],
    "image": "/sake-library/bottles/tenbu-junmai-daiginjo.svg",
    "rice": "Tojo Shobudani Yamada Nishiki",
    "polishingRatio": "35%",
    "abv": "15%",
    "flavorTags": [
      "Pear Sorbet",
      "Acacia Blossom",
      "Spring-Water Silk",
      "Crisp"
    ],
    "description": "Meaning 'Gift from Heaven,' Tenbu is acclaimed Kagoshima shochu house Nishi Shuzo's tour-de-force premium sake, brewed with 35%-milled Shobudani Yamada Nishiki. Delicate aromas of pear sorbet, acacia flower, and fresh chervil unfold over a crystal-clear, silky mid-palate with a poised dry finish.",
    "pairings": "Yellowtail sashimi, salmon roe, seafood tempura, sushi"
  },
  {
    "slug": "ubusuna-koko",
    "name": "Ubusuna Koko (Kabashiko)",
    "japaneseName": "産土 香子",
    "producer": "Hananoka Shuzo",
    "producerJa": "花の香酒造",
    "prefecture": "Kumamoto",
    "region": "Kyushu",
    "sakeType": "Junmai",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-03"
      }
    ],
    "image": "/sake-library/bottles/ubusuna-koko.svg",
    "rice": "Heirloom Higo Koko (肥後香子)",
    "polishingRatio": "Unclassified (Natural)",
    "abv": "13%",
    "flavorTags": [
      "Revived Edo Rice",
      "Champagne Fizz",
      "Savory Grain",
      "Kimoto"
    ],
    "description": "Brewed from Higo Koko, an ancient Edo-period Kumamoto heirloom rice painstakingly revived by Hananoka Shuzo over three years. Described as 'a sake told by the rice, not the yeast,' it pairs lively natural kimoto effervescence and white-peach brightness with noble steamed-grain aroma, herbal complexity, and electric acidity.",
    "pairings": "Charcoal-grilled fish, sashimi, local Kumamoto dishes, cheeses"
  },
  {
    "slug": "zaku-miyabi-no-tomo-nakadori",
    "name": "Zaku Miyabi no Tomo Nakadori",
    "japaneseName": "作 雅乃智 中取り",
    "producer": "Shimizu Seizaburo Shoten",
    "producerJa": "清水清三郎商店",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-26"
      }
    ],
    "image": "/sake-library/bottles/zaku-miyabi-no-tomo-nakadori.svg",
    "rice": "Yamada Nishiki",
    "polishingRatio": "50%",
    "abv": "16%",
    "flavorTags": [
      "Nakadori Press",
      "Rich Pear & Jasmine",
      "Glossy",
      "Layered"
    ],
    "description": "Collected strictly from the pure, unpressurized middle run (nakadori) of Zaku's Miyabi no Tomo mash. Lush aromas of ripe La France pear, white lily, and melon unfold into a dense, glossy, zero-roughness palate with opulent umami and a poised, lingering finish.",
    "pairings": "Lobster, sea bream, wagyu carpaccio, celebratory washoku"
  },
  {
    "slug": "zaku-omachi-55-2026",
    "name": "Zaku Omachi 55 (2026 Limited)",
    "japaneseName": "作 雄町 55 2026",
    "producer": "Shimizu Seizaburo Shoten",
    "producerJa": "清水清三郎商店",
    "prefecture": "Mie",
    "region": "Kansai",
    "sakeType": "Junmai Ginjo",
    "drinkDates": [
      {
        "label": "Aug 2026",
        "date": "2026-08-03"
      }
    ],
    "image": "/sake-library/bottles/zaku-omachi-55-2026.svg",
    "rice": "Okayama Omachi",
    "polishingRatio": "55%",
    "abv": "15%",
    "flavorTags": [
      "Tropical Pear",
      "Plush Omachi",
      "Clean Finish",
      "Modern"
    ],
    "description": "A limited vintage release from Zaku in Suzuka, Mie showcasing heirloom Omachi polished to 55%. Expressive notes of ripe pear, lychee, and white blossom meet Omachi's signature rich, layered mid-palate swell, tapering cleanly with Zaku's hallmark translucent precision.",
    "pairings": "Roast duck, tuna nigiri, grilled shellfish, sushi"
  },
  {
    "slug": "zankyo-super-7-2024",
    "name": "Zankyo Super 7 (2024)",
    "japaneseName": "残響 Super 7 二〇二四",
    "producer": "Niizawa Jozo",
    "producerJa": "新澤醸造店",
    "prefecture": "Miyagi",
    "region": "Tohoku",
    "sakeType": "Junmai Daiginjo",
    "drinkDates": [
      {
        "label": "Aug 2025",
        "date": "2025-08-24"
      }
    ],
    "image": "/sake-library/bottles/zankyo-super-7-2024.svg",
    "rice": "Miyagi Kura no Hana",
    "polishingRatio": "7%",
    "abv": "16%",
    "flavorTags": [
      "7% Rice Polish",
      "350-Hour Mill",
      "White Grape & Strawberry",
      "Ethereal"
    ],
    "description": "One of the world's pinnacle ultra-polished sakes: 93% of each Kura no Hana grain is milled away over 350 hours down to a 7% core. True to its name ('Reverb'), restrained notes of white grape, wild strawberry, and young pear illuminate the palate weightlessly before vanishing into pure crystalline reverberation.",
    "pairings": "Fine sushi, white fish crudo, French cuisine, enjoyed in Burgundy glass"
  }
];

export const PRODUCERS = Array.from(new Set(SAKES.map((s) => s.producer))).sort();
export const REGIONS = Array.from(new Set(SAKES.map((s) => s.region))).sort();
export const SAKE_TYPES = [
  "Junmai Daiginjo",
  "Junmai Ginjo",
  "Tokubetsu Junmai",
  "Junmai",
  "Kijoshu",
  "Sparkling",
];
