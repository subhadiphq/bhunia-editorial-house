// BHUNIA JOURNAL — Issue 01 editorial source. Metadata and bodies live here so routes stay thin.
// No authors, publication dates or schedules are stated: none have been approved.

export type CategorySlug = "fashion" | "art" | "material" | "culture" | "creative" | "the-house";
export type ImageKey = "women" | "hero" | "weave" | "hands" | "study" | "objects" | "men" | "overshirt" | "footwear";
export type HeroVariant = "portrait" | "full" | "type" | "house";

export type Section = { heading: string; paragraphs: string[] };
export type Reference = { label: string; href: string };
export type Article = {
  number: string;
  slug: string;
  category: CategorySlug;
  title: string;
  subtitle: string;
  standfirst: string;
  image: ImageKey;
  imageAlt: string;
  breakImage: ImageKey;
  breakAlt: string;
  pullQuote: string;
  variant: HeroVariant;
  sections: Section[];
  references?: Reference[];
};

export const journal = {
  name: "BHUNIA JOURNAL",
  tagline: "A Study of Fashion, Form & Culture.",
  issue: { number: "01", label: "Issue 01" },
} as const;

export const categories: Record<CategorySlug, { label: string; note: string }> = {
  fashion: { label: "Fashion", note: "Clothing, the body and the language of presence." },
  art: { label: "Art", note: "Perception, space and the discipline of looking." },
  material: { label: "Material", note: "Fibre, fabric and the character of a surface." },
  culture: { label: "Culture", note: "Heritage, identity and living traditions." },
  creative: { label: "Creative", note: "Process, proportion and purposeful restraint." },
  "the-house": { label: "The House", note: "The principles and direction of BHUNIA." },
};

export const categoryOrder: CategorySlug[] = ["fashion", "art", "material", "culture", "creative", "the-house"];

export const conceptCaption = "Conceptual image · Illustrative only. Not a BHUNIA product, archive or documentary photograph.";

export const articles: Article[] = [
  {
    number: "01",
    slug: "beyond-the-silhouette",
    category: "fashion",
    title: "Beyond the Silhouette",
    subtitle: "How fashion communicates identity, presence and the human form.",
    standfirst:
      "Before a garment is a trend, a label or a price, it is a relationship with a body. This essay considers what clothing says before anyone speaks.",
    image: "women",
    imageAlt: "A figure in a long, dark, column-like garment standing against a pale wall.",
    breakImage: "men",
    breakAlt: "A figure in a loose, structured coat, photographed in soft directional light.",
    pullQuote: "A silhouette is the first sentence a garment speaks, and the one most often remembered.",
    variant: "portrait",
    sections: [
      { heading: "The Human Form", paragraphs: [
        "Every garment begins with a body. Shoulders, spine, the turn of a wrist, the way weight settles into the hips when someone stands still: these are the conditions a designer works within, long before a sketch becomes a pattern.",
        "Clothing can follow that form closely, exaggerate it, or hold a respectful distance from it. Each choice is a position. To design is to decide how near the cloth should come to the person who wears it, and what that nearness should mean.",
      ] },
      { heading: "Beyond Appearance", paragraphs: [
        "It is easy to treat fashion as surface, a matter of colour, pattern and the season's preferences. Yet what we wear also changes how we move, how we sit and how we occupy a room. A heavy coat slows a stride; an open collar changes the angle of the head.",
        "Appearance is only the visible part of that exchange. Underneath it sits a quieter conversation between the garment and the wearer's sense of themselves, one that continues long after anyone else has stopped looking.",
      ] },
      { heading: "The Language of Silhouette", paragraphs: [
        "Silhouette is the outline a garment draws in space. Seen from a distance, before fabric, seam or detail can be read, it is often the whole message: long or cropped, columnar or volumetric, fitted or released.",
        "Designers have long used this outline to propose new ways of standing in the world. A shift in proportion, a shoulder moved a few centimetres, a hem lifted or lowered, can make a familiar body appear newly composed.",
      ] },
      { heading: "Fashion and Identity", paragraphs: [
        "Clothing has always carried signals of belonging: of region, occupation, faith, generation or chosen community. Some of those signals are inherited; others are deliberately invented by the person wearing them.",
        "Identity in dress is therefore never fixed. It is negotiated each morning, between what a person has been given and what they wish to say. Good design leaves room for that negotiation rather than deciding it on the wearer's behalf.",
      ] },
      { heading: "The Power of Expression", paragraphs: [
        "Expression in fashion does not require volume. A precise collar, an unusual length or a single considered fold can communicate as clearly as colour or ornament, and often with more confidence.",
        "What matters is intention. When a garment is shaped with a clear idea, the wearer inherits that clarity. They do not need to perform the clothes; the clothes support the person.",
      ] },
      { heading: "A Changing Perspective", paragraphs: [
        "Ideas about the body, about gender, age and what counts as an ideal shape, continue to change. Fashion can either resist those changes or help a wider range of people feel considered by design.",
        "To look beyond the silhouette is to remember that the outline is only the beginning. The deeper work is in how a garment treats the human being inside it: with attention, with proportion and with respect.",
      ] },
    ],
  },
  {
    number: "02",
    slug: "the-art-of-seeing",
    category: "art",
    title: "The Art of Seeing",
    subtitle: "How perspective transforms the way we understand form, space and beauty.",
    standfirst:
      "Looking is easy. Seeing takes time. An essay on perception, and on why the position from which we look shapes what we are able to understand.",
    image: "hero",
    imageAlt: "A lone figure in dark clothing within a wide, softly lit architectural space.",
    breakImage: "study",
    breakAlt: "A study of draped cloth and shadow on a neutral ground.",
    pullQuote: "To see well is not to look harder, but to look from somewhere new.",
    variant: "full",
    sections: [
      { heading: "The Act of Seeing", paragraphs: [
        "Most of what passes before our eyes is registered and forgotten. We recognise a chair, a doorway, a coat on a hook, and move on. Recognition is efficient, but it is not the same as seeing.",
        "Seeing asks for slowness. It notices the weight of a shadow, the edge where two surfaces meet, the way a colour shifts as the light changes through the afternoon. Artists and designers train this attention deliberately, because everything they make depends on it.",
      ] },
      { heading: "Perspective Changes Everything", paragraphs: [
        "Move a few steps to one side and an object changes. A sculpture that looked closed becomes open; a building that seemed flat reveals its depth. Perspective is not only a drawing technique but a reminder that every view is partial.",
        "This is why considered work rewards walking around it. The meaning of a form is rarely held in a single angle. It accumulates as the viewer moves, compares and returns.",
      ] },
      { heading: "The Language of Space", paragraphs: [
        "Space is not simply the absence of objects. It is a material in its own right, shaped by walls, by distance and by the intervals between things. A room can feel generous or tense depending on how its emptiness is arranged.",
        "In painting, architecture and dress alike, the space around a form is part of the form. The gap between a sleeve and an arm, or between two figures in a frame, carries as much intention as the solid shapes beside it.",
      ] },
      { heading: "Light, Shadow and Perception", paragraphs: [
        "Light gives form its volume. Without shadow, a fold of cloth or the curve of a wall would read as a flat shape. With it, depth, texture and time all become visible.",
        "Many artists have treated light itself as subject matter, building whole works around how it falls, fades and reflects. Their lesson for any maker is simple: the same object can be quiet or dramatic depending on how it is lit and from where it is seen.",
      ] },
      { heading: "Art Beyond the Object", paragraphs: [
        "Over the last century, artists have repeatedly questioned whether art must be a finished object at all. Installations, performances and works made of light or sound shift attention to experience, situation and the viewer's own presence.",
        "For design, this widening is useful. It suggests that a garment or a room is not only a thing to be owned but an encounter to be lived, judged by how it changes perception as much as by how it looks.",
      ] },
      { heading: "A Different Way Forward", paragraphs: [
        "The art of seeing cannot be completed. It is a practice, renewed each time we choose attention over habit. It begins with small refusals: to rush, to label too quickly, to accept the first view as the only one.",
        "For a fashion house, that practice is foundational. Before anything is cut or sewn, someone has to look carefully at a body, a material and a space, and see what they could become.",
      ] },
    ],
  },
  {
    number: "03",
    slug: "the-language-of-material",
    category: "material",
    title: "The Language of Material",
    subtitle: "Understanding texture, structure and the character of fabric.",
    standfirst:
      "Long before a garment has a shape, it has a material. Fibre, yarn and fabric construction decide how cloth will feel, fall and age.",
    image: "weave",
    imageAlt: "A close view of a woven textile surface showing yarn texture.",
    breakImage: "overshirt",
    breakAlt: "A folded garment in a muted tone, showing the weight of its cloth.",
    pullQuote: "A fabric is not chosen for how it looks still, but for how it behaves in motion.",
    variant: "type",
    sections: [
      { heading: "Material Before Design", paragraphs: [
        "Every textile begins with fibre. Some fibres are natural, such as cotton, linen, wool or silk. Some are regenerated or man-made cellulosics, such as viscose and lyocell, made by processing plant-derived cellulose. Others are synthetic, such as polyester and nylon, made from polymers.",
        "Fibres are usually spun into yarns, and yarns are woven or knitted into fabric. Not every textile follows this path: nonwovens can be formed by bonding fibres directly, without conventional yarn. Understanding these routes is the start of designing responsibly with cloth.",
      ] },
      { heading: "The Surface", paragraphs: [
        "Texture is the first thing the hand notices. It comes from the fibre, the twist of the yarn, the construction of the fabric and any finishing applied afterwards. Two cloths of the same fibre can feel entirely different.",
        "Surface also shapes how a material meets light. A tight, smooth face reflects; a looser or brushed surface absorbs and softens. In a restrained palette, this play of light is often where character lives.",
      ] },
      { heading: "Weight & Drape", paragraphs: [
        "Fabric weight is often expressed as GSM, grams per square metre. It is a measure of mass per area, useful for comparison, but it is not a score of quality. A lighter cloth is not inherently inferior, and a heavier one is not automatically better.",
        "Drape describes how a fabric hangs and folds under its own weight. It depends on fibre, yarn, construction and finish together. A designer chooses drape according to intent: crisp for structure, fluid for movement.",
      ] },
      { heading: "Structure & Weave", paragraphs: [
        "In woven fabric, warp and weft yarns interlace in a pattern called the weave. Plain weave, twill and satin are three fundamental structures. Satin, in particular, is a weave, not a fibre: it can be made from silk, polyester or other yarns.",
        "Knitted fabrics, by contrast, are formed from interlocking loops, which usually gives them more stretch. Structure determines stability, surface and behaviour, which is why it matters as much as fibre content.",
      ] },
      { heading: "Material and Function", paragraphs: [
        "A material must serve the life of the garment. Breathability, warmth, resistance to wear, ease of care and how a fabric recovers after movement all depend on its composition and construction.",
        "Claims about performance belong to proper testing. Without it, a responsible description stays with what is known: the fibre, the structure, and how the cloth is intended to be used.",
      ] },
      { heading: "The Designer's Choice", paragraphs: [
        "Choosing a material is a design decision as significant as choosing a silhouette. It sets the limits of what a garment can do and the way it will age with its owner.",
        "The most considered pieces often begin with a single fabric that suggests its own form. Listening to that material, rather than forcing it, is where quiet confidence in clothing begins.",
      ] },
    ],
  },
  {
    number: "04",
    slug: "india-a-world-of-many-cultures",
    category: "culture",
    title: "India, A World of Many Cultures",
    subtitle: "Exploring the heritage, identities and living traditions that define the cultural landscape of India.",
    standfirst:
      "India is not one culture but many, shaped by geography, language, belief and everyday life. This essay offers a perspective, not a complete account.",
    image: "hands",
    imageAlt: "Hands holding folded dark cloth in dim light.",
    breakImage: "weave",
    breakAlt: "A close view of a woven textile surface.",
    pullQuote: "To speak of Indian culture in the singular is already to miss most of it.",
    variant: "full",
    sections: [
      { heading: "A Civilization of Many Worlds", paragraphs: [
        "The Indian subcontinent has been home to human settlement and complex societies for thousands of years. Its history includes many kingdoms, faiths, trade routes and exchanges, each leaving layers that continue to shape the present.",
        "For that reason, India resists simple description. It is better understood as many worlds sharing a landscape: distinct, connected and constantly in conversation with one another.",
      ] },
      { heading: "The Geography of Culture", paragraphs: [
        "Mountains, plains, deserts, forests, coastlines and great river systems such as the Ganga, the Indus basin, the Brahmaputra, the Godavari and the Kaveri have long influenced where people live, what they grow and how communities meet.",
        "Climate and landscape have shaped food, architecture, festivals and dress. A garment suited to one region's heat or monsoon may make little sense in another, which is one reason regional textile traditions differ so widely.",
      ] },
      { heading: "The Diversity of Identity", paragraphs: [
        "Language is one of the clearest signs of this diversity. The 2011 Census of India grouped the mother tongues reported by respondents into 121 languages, and the Constitution's Eighth Schedule now lists 22 languages.",
        "Identity in India is also shaped by region, faith, community, family and personal choice. Many people hold several of these identities at once, and they rarely fit into a single neat category.",
      ] },
      { heading: "Traditions That Continue to Live", paragraphs: [
        "Many Indian traditions are not museum pieces but living practices, carried through families and communities and adapted over time. Music, dance, craft, ritual, storytelling and food are passed on as much by doing as by writing.",
        "UNESCO's World Heritage and Intangible Cultural Heritage lists include a number of Indian sites and practices. They are useful examples, but they are neither a ranking nor a complete picture of what India's communities value.",
      ] },
      { heading: "The Cultural Language of India", paragraphs: [
        "Art, architecture and folk forms form a visual language that varies from region to region: in temple and mosque architecture, in painted and woven surfaces, in household decoration and in the patterns of everyday objects.",
        "These forms belong to the communities that created and sustain them. Drawing inspiration responsibly means recognising provenance, crediting context and avoiding the reduction of meaningful practice to decorative motif.",
      ] },
      { heading: "Tradition in a Modern India", paragraphs: [
        "Contemporary India is urban and rural, digital and handmade, local and global at once. Tradition and modernity are not simply opposites; many people move between them each day.",
        "For anyone working in fashion, this is a reminder to approach Indian culture with humility. The task is not to define it, but to listen carefully and to create without taking what does not belong to us.",
      ] },
    ],
    references: [
      { label: "Census of India — Office of the Registrar General & Census Commissioner", href: "https://censusindia.gov.in/" },
      { label: "UNESCO World Heritage Centre — India", href: "https://whc.unesco.org/en/statesparties/in" },
      { label: "UNESCO Intangible Cultural Heritage — India", href: "https://ich.unesco.org/en/state/india-IN" },
    ],
  },
  {
    number: "05",
    slug: "the-discipline-of-less",
    category: "creative",
    title: "The Discipline of Less",
    subtitle: "How restraint, proportion and purposeful simplicity shape meaningful design.",
    standfirst:
      "Simplicity is rarely simple to achieve. It is the result of many decisions, most of them about what to leave out.",
    image: "study",
    imageAlt: "A study of draped cloth on a neutral ground.",
    breakImage: "footwear",
    breakAlt: "A single shoe photographed against a plain surface.",
    pullQuote: "Reduction is not emptiness. It is the moment when every remaining element has a reason.",
    variant: "portrait",
    sections: [
      { heading: "The Power of Reduction", paragraphs: [
        "Reduction is a method: removing what is unnecessary until the essential idea becomes clear. It is slower than addition, because each removal must be tested against what the work still needs.",
        "When done well, reduction does not feel like absence. It feels like focus. The eye knows where to rest, and the hand understands how an object should be used.",
      ] },
      { heading: "Purpose Before Decoration", paragraphs: [
        "Decoration is not wrong, but it should not cover a lack of purpose. A seam can be structural and beautiful at once; a pocket can be useful and well placed.",
        "Designing from purpose asks a simple question at every step: what is this for? The answers produce forms that feel inevitable rather than arbitrary.",
      ] },
      { heading: "The Language of Proportion", paragraphs: [
        "When ornament is reduced, proportion carries the work. The relationship between length and width, between a collar and a shoulder, or between a window and a wall becomes the main source of character.",
        "Small differences are amplified in simple work. A few millimetres can change a garment from ordinary to precise, which is why restraint demands more care, not less.",
      ] },
      { heading: "Space as a Creative Element", paragraphs: [
        "Negative space, the area around and between forms, is an active part of composition. In a page, a room or a garment, it gives elements room to be seen.",
        "Used deliberately, space creates calm and hierarchy. It allows a single line of text, a single object or a single figure to hold attention without competition.",
      ] },
      { heading: "Restraint Across Design", paragraphs: [
        "Minimalism, as an art movement, emerged in the United States in the 1960s through artists such as Donald Judd, who explored industrial materials and simple, often repeated forms. The broader design idea of restraint is related but not the same thing.",
        "Different figures approached restraint in different ways. The architect Ludwig Mies van der Rohe is associated with clarity of structure; the industrial designer Dieter Rams set out principles for good design centred on usefulness; the fashion designer Jil Sander became known for precise, pared-back clothing. Their contexts and philosophies are distinct, and they should not be treated as one school.",
      ] },
      { heading: "When Simplicity Becomes Distinction", paragraphs: [
        "In a crowded visual world, restraint can become the most distinctive choice. Work that does not compete for attention can earn it for longer.",
        "The discipline of less is ultimately a discipline of care: caring enough about each element to question it, and caring enough about the result to stop when it is complete.",
      ] },
    ],
    references: [
      { label: "Tate — Art term: Minimalism", href: "https://www.tate.org.uk/art/art-terms/m/minimalism" },
      { label: "Vitsœ — Dieter Rams: ten principles for good design", href: "https://www.vitsoe.com/gb/about/good-design" },
      { label: "Judd Foundation", href: "https://juddfoundation.org/" },
    ],
  },
  {
    number: "06",
    slug: "a-new-perspective-the-bhunia-vision",
    category: "the-house",
    title: "A New Perspective: The BHUNIA Vision",
    subtitle: "The principles and ambitions shaping an independent fashion house.",
    standfirst:
      "An independent house is defined less by what it sells than by how it sees. These are the principles BHUNIA intends to work by.",
    image: "objects",
    imageAlt: "A composed arrangement of objects on a plain surface in soft light.",
    breakImage: "weave",
    breakAlt: "A close view of a woven textile surface.",
    pullQuote: "Rooted in the earth. Crafted in silence.",
    variant: "house",
    sections: [
      { heading: "The Beginning of a Perspective", paragraphs: [
        "BHUNIA begins with a point of view rather than a product: that clothing can be architectural without being severe, luxurious without excess, and expressive without noise.",
        "The name and the tagline, rooted in the earth and crafted in silence, describe a temperament. Grounded, attentive and unhurried, it is the standard against which every future decision will be measured.",
      ] },
      { heading: "Experience & Continuity", paragraphs: [
        "BHUNIA is connected to a family clothing trade that began in 1998, working with fabrics and ready-made garments. That experience is a source of familiarity with cloth and with how people choose what they wear.",
        "The family trade and the fashion house are distinct. 1998 marks the beginning of the family business, not the founding of BHUNIA, whose founding year is not stated here. The house carries continuity forward without claiming a history that is not its own.",
      ] },
      { heading: "A Design Philosophy", paragraphs: [
        "The house's design direction draws on architectural minimalism, practical luxury and a restrained avant-garde. Form should be clear, proportion considered and every detail purposeful.",
        "Practical luxury means pieces intended to be worn and lived in, not only admired. Restraint means that experiment, when it appears, is precise rather than loud.",
      ] },
      { heading: "Beyond Conventional Fashion", paragraphs: [
        "BHUNIA is planned as an editorial house rather than a conventional shop. The intended model is application-led: pieces would be offered by application and invitation, not through open public sale.",
        "This model is still in preparation. No application process, terms or fees are in effect, and nothing on this page is an offer.",
      ] },
      { heading: "The Meaning of an Edition", paragraphs: [
        "The house intends to release work in editions. Once an edition is sold out, that exact design is not reproduced in the same form. The principle is meant to give each piece lasting integrity.",
        "An Owner Registry is planned as an anonymous record of editions, without showing owner identity. It is an intention for the future, not a live system.",
      ] },
      { heading: "A Direction, Not a Destination", paragraphs: [
        "BHUNIA's outlook is international in ambition. It hopes, over time, to speak to people who value restraint and care wherever they are. That is an aspiration, not a description of current operations.",
        "A vision is not a finished map. It is a direction held steadily, refined through work, and judged by whether each piece honours the perspective it began with.",
      ] },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function articlesIn(category: CategorySlug): Article[] {
  return articles.filter((a) => a.category === category);
}

export function isCategory(value: string): value is CategorySlug {
  return value in categories;
}

export function neighbours(slug: string): { prev?: Article; next?: Article } {
  const i = articles.findIndex((a) => a.slug === slug);
  const out: { prev?: Article; next?: Article } = {};
  const prev = articles[i - 1];
  const next = articles[i + 1];
  if (i > 0 && prev) out.prev = prev;
  if (next) out.next = next;
  return out;
}

export function readingMinutes(a: Article): number {
  const text = [a.standfirst, ...a.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
}
