// BHUNIA JOURNAL — Issue 01 editorial source. Metadata and complete approved manuscripts live here.
// No authors, publication dates or schedules are stated: none have been approved.

export type CategorySlug = "fashion" | "art" | "material" | "culture" | "creative" | "the-house";
export type ImageKey =
  "women" | "hero" | "weave" | "hands" | "study" | "objects" | "men" | "overshirt" | "footwear";
export type HeroVariant = "portrait" | "full" | "type" | "house";

export type Section = { heading: string; paragraphs: string[] };
export type Reference = { label: string; href: string };
export type Article = {
  number: string;
  slug: string;
  category: CategorySlug;
  title: string;
  subtitle: string;
  standfirst: string[];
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

export const categoryOrder: CategorySlug[] = [
  "fashion",
  "art",
  "material",
  "culture",
  "creative",
  "the-house",
];

export const conceptCaption =
  "Conceptual image · Illustrative only. Not a BHUNIA product, archive or documentary photograph.";

export const articles: Article[] = [
  {
    number: "01",
    slug: "beyond-the-silhouette",
    category: "fashion",
    title: "Beyond the Silhouette",
    subtitle: "How fashion communicates identity, presence and the human form.",
    standfirst: [
      "A garment begins with the body, but its meaning does not end there. The way clothing follows, frames, conceals or transforms the human form can influence how a person feels, how they are perceived and how they choose to present themselves.",
      "Fashion is often discussed through trends, labels and appearances. Yet beneath those visible changes lies a more personal relationship: the relationship between dress and identity.",
    ],
    image: "women",
    imageAlt: "A figure in a long, dark, column-like garment standing against a pale wall.",
    breakImage: "men",
    breakAlt: "A figure in a loose, structured coat, photographed in soft directional light.",
    pullQuote: "The garment does not simply cover the body. It frames it.",
    variant: "portrait",
    sections: [
      {
        heading: "The Human Form",
        paragraphs: [
          "Clothing is never experienced in isolation from the body. Its length, volume, structure and movement create a relationship with the person wearing it. A silhouette can extend a line, soften a form, create volume or alter the visual balance of the body.",
          "The garment does not simply cover the body. It frames it.",
          "That frame is shaped by design decisions: where a shoulder line sits, how fabric falls, how a seam directs the eye, or how much space a garment allows between itself and the body. Small changes can produce very different visual experiences.",
        ],
      },
      {
        heading: "Beyond Appearance",
        paragraphs: [
          "What we wear can communicate something about how we understand ourselves, but clothing does not have one fixed meaning.",
          "The same garment may represent confidence to one person, familiarity to another and experimentation to someone else. Personal history, social context, culture and individual preference all influence how dress is understood.",
          "Research in the social psychology of dress has examined these relationships between clothing, the body, self-perception and the impressions formed by others. It suggests that dress is more than a surface choice: it participates in how identity is expressed and interpreted.",
          "Yet appearance should never be treated as a complete description of a person. A silhouette may suggest a point of view; it cannot explain the whole individual.",
        ],
      },
      {
        heading: "The Language of Silhouette",
        paragraphs: [
          "Silhouette is one of fashion’s most immediate visual languages.",
          "A fitted form can create a different sense of presence from a relaxed or oversized one. A sharply structured shoulder may introduce visual authority; a fluid drape may suggest movement. Proportion can make a garment feel balanced, elongated, compact or deliberately unconventional.",
          "These effects are not universal rules. They are design possibilities. Their success depends on context, material, construction and the person wearing the garment.",
          "Silhouette is therefore not simply a question of shape. It is a negotiation between body, garment and movement.",
        ],
      },
      {
        heading: "Fashion and Identity",
        paragraphs: [
          "Dress can express belonging, individuality, memory and change. It may connect a person to a community, reflect a chosen identity or challenge an expectation.",
          "At the same time, fashion exists within social systems. Availability, work, economy, geography and cultural conventions influence what people can wear and how their choices are interpreted.",
          "This makes fashion a complex form of communication. It can express freedom, but it can also reflect limitations. Its language is personal, social and constantly changing.",
        ],
      },
      {
        heading: "The Power of Expression",
        paragraphs: [
          "The most considered designs do not impose a single interpretation on the wearer. They create possibilities.",
          "A garment may be expressive through its cut, construction, material or restraint. It need not rely on excess detail to communicate an idea. Equally, complexity is not automatically a weakness. What matters is whether the visual language feels intentional and coherent.",
          "Design becomes meaningful when form and expression work together.",
        ],
      },
      {
        heading: "A Changing Perspective",
        paragraphs: [
          "The human form is not a fixed design standard. Bodies differ, movement differs and identity evolves. Fashion gains depth when it recognises this variety rather than reducing people to a single ideal silhouette.",
          "Beyond the silhouette lies a more important question: what kind of relationship does a garment create with the person who wears it?",
          "Fashion becomes more than appearance when it allows the human form to be understood, interpreted and expressed in more than one way.",
        ],
      },
    ],
    references: [
      {
        href: "https://link.springer.com/article/10.1186/s40691-014-0020-7",
        label: "“Dress, body and self: research in the social psychology of dress” (2014).",
      },
      {
        href: "https://journals.sagepub.com/doi/10.1177/0887302X9201000401",
        label: "“Dress and Identity” (1992).",
      },
    ],
  },
  {
    number: "02",
    slug: "the-art-of-seeing",
    category: "art",
    title: "The Art of Seeing",
    subtitle: "How perspective transforms the way we understand form, space and beauty.",
    standfirst: [
      "Looking is immediate. Seeing takes attention.",
      "A room, an object or an artwork may remain unchanged while our understanding of it shifts. A different angle reveals a new relationship. Light changes the character of a surface. Space alters the importance of what occupies it. What first appeared simple may become complex when observed more carefully.",
      "Art begins not only with what is made, but also with how it is seen.",
    ],
    image: "hero",
    imageAlt: "A lone figure in dark clothing within a wide, softly lit architectural space.",
    breakImage: "study",
    breakAlt: "A study of draped cloth and shadow on a neutral ground.",
    pullQuote:
      "Beauty is not always waiting to be found in an object. Sometimes it emerges through the way we learn to see it.",
    variant: "full",
    sections: [
      {
        heading: "The Act of Seeing",
        paragraphs: [
          "Visual experience is shaped by more than the object in front of us. Line, form, colour, texture, light and composition work together to guide attention.",
          "The eye moves across an image, pauses at contrasts and notices relationships between elements. A strong composition can direct that movement; an unexpected arrangement can interrupt it.",
          "Seeing is therefore an active process. We observe, compare, recognise and interpret. The meaning of an artwork may begin with its visible qualities before extending into context and association.",
        ],
      },
      {
        heading: "Perspective Changes Everything",
        paragraphs: [
          "Perspective can refer to a technical method of representing depth, but it also describes a point of view.",
          "In a drawing or photograph, the position of the viewer changes the apparent scale and relationship of forms. A low viewpoint may make a structure appear monumental. A close viewpoint can turn an ordinary detail into the central subject. Distance can simplify a scene, while proximity reveals texture and construction.",
          "The same principle applies beyond images. A building, garment or object may be understood differently as we move around it. Its form is not experienced from one position alone.",
          "Perspective does not merely change what is visible. It changes what becomes important.",
        ],
      },
      {
        heading: "The Language of Space",
        paragraphs: [
          "Space is not simply the area left empty around an object. It is an active part of composition.",
          "Positive space is occupied by the primary form. Negative space is created by the area around and between forms. Their relationship influences balance, emphasis and visual tension.",
          "An object surrounded by generous space may appear isolated, monumental or deliberately emphasised. Closely arranged elements may create density, movement or intimacy.",
          "In architecture, space is experienced physically. In painting and photography, it may be constructed through perspective, scale, overlapping forms, contrast and position. In installation art, the viewer’s movement can become part of the work itself.",
        ],
      },
      {
        heading: "Light, Shadow and Perception",
        paragraphs: [
          "Light reveals surface, but it also changes the way surface is understood.",
          "A material may appear smooth under diffuse light and sharply textured under directional illumination. Shadows can define volume, conceal detail or introduce new geometric forms. Reflections can make a surface appear deeper or more distant than it is.",
          "Light is therefore not only a technical condition of seeing. It is a compositional element.",
          "The relationship between light and shadow can create rhythm, tension and atmosphere without changing the objects themselves. A familiar form may become unfamiliar when its lighting changes.",
        ],
      },
      {
        heading: "Art Beyond the Object",
        paragraphs: [
          "Art does not always depend on a contained object. An installation may occupy a room; a photograph may reorganise a familiar landscape; an architectural intervention may change the way a place is experienced.",
          "In these situations, the viewer is not simply looking at an artwork from outside. Position, movement and duration may become part of the experience.",
          "The boundaries between object, environment and observer can become less certain. The space around a work may carry as much significance as the work itself.",
        ],
      },
      {
        heading: "A Different Way Forward",
        paragraphs: [
          "To see carefully is to remain open to more than one interpretation. Visual analysis can describe what is present, but it should not pretend that every viewer will reach the same conclusion.",
          "The value of looking lies partly in this possibility of discovery.",
          "A shift in perspective can transform an ordinary object into a subject of attention. It can reveal structure where we saw decoration, relationships where we saw separate forms, and intention where we saw chance.",
          "Beauty is not always waiting to be found in an object. Sometimes it emerges through the way we learn to see it.",
        ],
      },
    ],
    references: [
      {
        href: "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
        label: "Getty, Understanding Formal Analysis.",
      },
      {
        href: "https://doi.org/10.1080/13506285.2024.2320762",
        label: "“A framework connecting vision and depiction” (2024).",
      },
    ],
  },
  {
    number: "03",
    slug: "the-language-of-material",
    category: "material",
    title: "The Language of Material",
    subtitle: "Understanding texture, structure and the character of fabric.",
    standfirst: [
      "Before a garment becomes a finished form, it begins with material.",
      "Fabric determines how a design can fall, hold its shape, respond to movement and feel against the body. It influences construction, appearance, comfort and care. A material is therefore not a finishing choice added after design. It is one of the conditions from which design develops.",
      "To understand fabric is to understand a language of touch, weight, structure and behaviour.",
    ],
    image: "weave",
    imageAlt: "A close view of a woven textile surface showing yarn texture.",
    breakImage: "overshirt",
    breakAlt: "A folded garment in a muted tone, showing the weight of its cloth.",
    pullQuote:
      "A fabric has its own character. Design becomes more considered when that character is understood rather than forced.",
    variant: "type",
    sections: [
      {
        heading: "Material Before Design",
        paragraphs: [
          "Textile materials begin with fibres, but not every fabric follows the same manufacturing route.",
          "Many familiar textiles follow a sequence from fibre to yarn and then to fabric. Fibres may be spun into yarns, which can be woven or knitted. Nonwoven materials, however, can be formed by bonding or entangling fibres or webs without first making conventional yarn.",
          "The distinction matters. Fibre composition tells us what a material is made from; construction tells us how its elements are arranged.",
          "Natural fibres include plant-based cellulosic fibres such as cotton and flax, and animal-based protein fibres such as wool and silk. Man-made fibres include regenerated cellulosic materials and synthetic polymers. These categories are not interchangeable: a regenerated cellulose fibre and a petroleum-derived synthetic fibre have different origins and production routes.",
        ],
      },
      {
        heading: "The Surface",
        paragraphs: [
          "Texture is often the first property we notice.",
          "A fabric may feel smooth, crisp, soft, dry, brushed, compact or irregular. Its surface may reflect light evenly or break it into highlights and shadows. These qualities influence both touch and appearance.",
          "Texture is affected by fibre characteristics, yarn construction, fabric structure and finishing. A surface cannot always be understood from fibre content alone.",
          "A cotton fabric, for example, can feel and behave very differently depending on its yarn, weave, weight and finish. The fibre name is only the beginning of the description.",
        ],
      },
      {
        heading: "Weight & Drape",
        paragraphs: [
          "Weight is one part of a fabric’s character, but it does not tell the whole story.",
          "GSM—grams per square metre—is a measurement of mass per unit area. It can help describe whether a fabric is comparatively light or heavy. It does not, by itself, establish quality.",
          "Drape describes how a fabric falls or hangs under its own weight. It is influenced by bending behaviour, construction, thickness, yarn characteristics and finishing. Two fabrics with similar GSM may behave differently when shaped into a garment.",
          "A heavier material may provide structure, while a lighter one may move more freely. Neither is inherently better. The right choice depends on the design, intended use and desired experience.",
        ],
      },
      {
        heading: "Structure & Weave",
        paragraphs: [
          "In woven fabric, two yarn systems—warp and weft—interlace to form a structure. Plain, twill and satin are different weave structures, each creating a distinctive arrangement and surface effect.",
          "Satin is a weave structure, not a fibre. Satin fabrics may be made from different fibre types, and their behaviour depends on more than the name of the weave.",
          "Knitted fabrics are formed through loops of yarn. Their construction can create varying degrees of stretch, recovery and surface character.",
          "Nonwoven fabrics are made through processes such as mechanical, chemical or thermal bonding. Because they do not require conventional yarn interlacing or knitting loops, they form a separate family of structures.",
          "Each construction creates possibilities and limitations for design.",
        ],
      },
      {
        heading: "Material and Function",
        paragraphs: [
          "A fabric should be evaluated in relation to what it needs to do.",
          "Strength, elongation, abrasion resistance, pilling, dimensional stability, colour fastness, moisture behaviour and air permeability are among the properties that may matter in different applications. Standardised tests can assess selected performance characteristics, but no single test describes every aspect of a fabric.",
          "Comfort, durability, appearance and care requirements must be considered together. A material that performs well in one context may be unsuitable in another.",
          "Material intelligence is the ability to understand these relationships before making a design decision.",
        ],
      },
      {
        heading: "The Designer's Choice",
        paragraphs: [
          "Choosing a fabric is not simply selecting a colour or surface. It is deciding how a design will exist.",
          "The material must support the form, suit the intended function and work with the construction. It should be understood for what it can do—and for what it cannot.",
          "The strongest material decision is not necessarily the most expensive or visually striking one. It is the one that gives the design the qualities it requires.",
          "A fabric has its own character. Design becomes more considered when that character is understood rather than forced.",
        ],
      },
    ],
    references: [
      {
        href: "https://ebooks.inflibnet.ac.in/hsp08/chapter/textile-fibres/",
        label: "INFLIBNET, Textile Fibres.",
      },
      {
        href: "https://www.cbse.gov.in/cbsenew/Rec_Syllabus/Design_Faishon.pdf",
        label: "CBSE, Design (Fashion), fabric construction and woven structures.",
      },
      {
        href: "https://circot.icar.gov.in/testing-services",
        label: "ICAR-CIRCOT, textile testing services.",
      },
    ],
  },
  {
    number: "04",
    slug: "india-a-world-of-many-cultures",
    category: "culture",
    title: "India, A World of Many Cultures",
    subtitle:
      "Exploring the heritage, identities and living traditions that define the cultural landscape of India.",
    standfirst: [
      "India cannot be understood through a single image.",
      "Its cultural landscape is shaped by geography, language, memory, belief, migration, artistic practice and everyday life. Across regions, communities have developed distinct ways of expressing belonging and continuity. These traditions do not exist in isolation; they meet, adapt, influence one another and change over time.",
      "The idea of India is therefore not a single cultural formula. It is a continuing conversation among many worlds.",
    ],
    image: "hands",
    imageAlt: "Hands holding folded dark cloth in dim light.",
    breakImage: "weave",
    breakAlt: "A close view of a woven textile surface.",
    pullQuote: "India cannot be understood through a single image.",
    variant: "full",
    sections: [
      {
        heading: "A Civilization of Many Worlds",
        paragraphs: [
          "The history of the Indian subcontinent is layered. Different regions have experienced different political formations, trade networks, religious movements, artistic developments and social transformations.",
          "These histories have left their marks on architecture, music, food, clothing, craft and public life. Yet no single period or tradition can represent the whole.",
          "Cultural identity is formed through both continuity and change. A tradition may carry inherited knowledge while also responding to new circumstances. Its history is not frozen at the moment it first emerged.",
        ],
      },
      {
        heading: "The Geography of Culture",
        paragraphs: [
          "Geography influences how communities live and create.",
          "Mountains, rivers, coastlines, plains, forests and climate have shaped settlement, livelihood, movement and the use of local materials. They have influenced food systems, architecture, craft practices and patterns of exchange.",
          "But geography does not determine culture on its own. Communities interpret their environments through knowledge, belief, labour and social organisation. Similar environments may support different traditions, while trade and migration may connect distant places.",
          "The cultural landscape is shaped by both place and movement.",
        ],
      },
      {
        heading: "The Diversity of Identity",
        paragraphs: [
          "Language is one of the most visible expressions of cultural diversity, but it is only one part of identity.",
          "A community may share a language while containing many differences in region, religion, class, occupation, generation and personal experience. Conversely, people who speak different languages may share artistic practices, histories or forms of everyday life.",
          "Identity is not a simple label. It can be local and national, inherited and chosen, stable in some contexts and changing in others.",
          "Understanding cultural diversity requires attention to the people who sustain it, not just the visible symbols associated with them.",
        ],
      },
      {
        heading: "Traditions That Continue to Live",
        paragraphs: [
          "India’s living cultural traditions include performance, ritual, music, craft, oral knowledge and festive practice.",
          "Garba of Gujarat, Durga Puja in Kolkata, the traditional brass and copper utensil-making craft of the Thatheras of Jandiala Guru in Punjab, Sankirtana of Manipur and Chhau dance are examples recognised on UNESCO’s Intangible Cultural Heritage lists.",
          "They represent different histories and practices. They should not be treated as interchangeable examples of a single national style, nor as a complete catalogue of Indian culture.",
          "A tradition remains alive through the people who practise, teach, adapt and care for it. Documentation can help preserve knowledge, but the living context of a practice matters just as much as its description.",
        ],
      },
      {
        heading: "The Cultural Language of India",
        paragraphs: [
          "Culture is communicated through more than monuments and formal art.",
          "It is present in the design of everyday objects, the organisation of a household, the rhythm of a performance, the making of a textile, the sharing of food and the language of a local landscape.",
          "Textiles, clothing and adornment can carry histories of place, technique, community and exchange. Their patterns and forms may have meanings that are not visible to an outside observer. To understand them responsibly requires attention to provenance, context and the people connected to their making.",
          "A motif should not be separated from its meaning simply because it is visually appealing.",
        ],
      },
      {
        heading: "Tradition in a Modern India",
        paragraphs: [
          "Tradition and modernity are not opposite forces.",
          "Communities continue to reinterpret inherited practices in response to changing economies, technologies, environments and forms of expression. Some traditions adapt through new materials or audiences; others face challenges related to livelihood, transmission and recognition.",
          "Preservation does not mean preventing change. It means supporting the conditions through which knowledge and practice can continue with dignity and context.",
          "India’s cultural strength lies not in uniformity, but in the ability of many identities and traditions to exist, interact and evolve.",
          "To understand this diversity is to look beyond decoration and recognise the human knowledge behind cultural expression.",
        ],
      },
    ],
    references: [
      {
        href: "https://culture.gov.in/intangible-cultural-heritage",
        label: "Ministry of Culture, Government of India, Intangible Cultural Heritage.",
      },
      {
        href: "https://ich.unesco.org/en/state/india-IN",
        label: "UNESCO, India: Intangible Cultural Heritage.",
      },
    ],
  },
  {
    number: "05",
    slug: "the-discipline-of-less",
    category: "creative",
    title: "The Discipline of Less",
    subtitle: "How restraint, proportion and purposeful simplicity shape meaningful design.",
    standfirst: [
      "Simplicity is often mistaken for the absence of design. Yet a simple form may be the result of many decisions: what to retain, what to remove, what to emphasise and what to leave unresolved.",
      "Restraint is not the same as doing less work. It requires the discipline to make each element justify its presence.",
    ],
    image: "study",
    imageAlt: "A study of draped cloth on a neutral ground.",
    breakImage: "footwear",
    breakAlt: "A single shoe photographed against a plain surface.",
    pullQuote: "The discipline of less is ultimately the discipline of intention.",
    variant: "portrait",
    sections: [
      {
        heading: "The Power of Reduction",
        paragraphs: [
          "Reduction begins with understanding the whole.",
          "A design may contain many elements, but not all of them contribute equally to its purpose. Some provide structure; others create emphasis or meaning. Some may simply compete for attention.",
          "Editing is the process of recognising the difference.",
          "This does not mean that every design should become minimal. Reduction is useful when it clarifies an idea. It becomes limiting when complexity is removed without understanding why it was there.",
        ],
      },
      {
        heading: "Purpose Before Decoration",
        paragraphs: [
          "Decoration can enrich a design, but it cannot replace its underlying logic.",
          "A garment must work as a garment. Its material, construction, fit and function should support its appearance. An architectural space must respond to how people move through it. An object should communicate its purpose through its form and use.",
          "The relationship between function and aesthetics is not a choice between beauty and utility. In considered design, the two can strengthen one another.",
          "The question is not whether decoration should exist. It is whether it contributes to the work.",
        ],
      },
      {
        heading: "The Language of Proportion",
        paragraphs: [
          "Proportion is one of the quiet foundations of design.",
          "Scale, balance, rhythm, symmetry and asymmetry influence how forms relate to one another. In fashion, the relationship between shoulder, length, volume, seam and opening can change the entire character of a silhouette.",
          "A small shift may create a strong visual effect. A large form may feel balanced when its parts are carefully related. An asymmetrical arrangement may be coherent when its tension is intentional.",
          "Proportion does not need to follow a universal formula. It requires judgement within the context of the design.",
        ],
      },
      {
        heading: "Space as a Creative Element",
        paragraphs: [
          "Space is not an empty remainder. It is part of the composition.",
          "In a visual work, negative space can give a form room to become legible. In architecture, the space between structures can guide movement and create atmosphere. In fashion, the space between garment and body can influence silhouette and motion.",
          "The same idea applies to editorial design. Whitespace can establish hierarchy, slow the reading experience and give images or words greater emphasis.",
          "Used without purpose, empty space becomes a gap. Used deliberately, it becomes an element.",
        ],
      },
      {
        heading: "Restraint Across Design",
        paragraphs: [
          "Minimalism is associated with different histories and practices. Minimalist art emerged as a distinct movement in the United States during the 1960s, with simplified geometric forms, industrial materials and an expanded attention to physical space. Minimalist fashion, as described in fashion museum research, has its own emphasis on reduction, function, clean lines and the relationship between garment and body.",
          "These histories are related through certain visual concerns, but they are not identical.",
          "Designers and thinkers also approach restraint from different positions. Dieter Rams developed principles for useful, honest and carefully considered product design. Donald Judd’s work explored form, material and space in art. Mies van der Rohe’s architectural practice cannot be reduced to a single slogan, and Jil Sander’s approach to fashion has its own context and history.",
          "Their work offers different ways to think about clarity and form—not one universal method to copy.",
        ],
      },
      {
        heading: "When Simplicity Becomes Distinction",
        paragraphs: [
          "Simplicity becomes meaningful when it is supported by quality of thought and execution.",
          "A restrained garment still depends on material choice, fit, construction, finishing and proportion. A quiet visual composition still requires hierarchy and precision. A plain surface does not automatically create a strong design.",
          "Nor does minimalism mean that every colour, texture or expressive gesture must disappear. Restraint is a matter of judgement, not a fixed palette.",
          "The discipline of less is ultimately the discipline of intention.",
          "What remains should be there for a reason. What is removed should make the whole more coherent. And what appears simple should carry the evidence of careful thought.",
        ],
      },
    ],
    references: [
      {
        href: "https://www.moma.org/momaorg/shared/flattened_pages/moma_learning/themes/minimalism/",
        label: "MoMA, Minimalism.",
      },
      {
        href: "https://exhibitions.fitnyc.edu/minimalism-maximalism/",
        label: "FIT Museum, Minimalism/Maximalism.",
      },
      {
        href: "https://tenprinciples.design/",
        label: "Dieter Rams, Ten Principles for Good Design.",
      },
      {
        href: "https://www.vitsoe.com/us/about/good-design",
        label: "Vitsœ, Good Design.",
      },
    ],
  },
  {
    number: "06",
    slug: "a-new-perspective-the-bhunia-vision",
    category: "the-house",
    title: "A New Perspective: The BHUNIA Vision",
    subtitle: "The principles and ambitions shaping an independent fashion house.",
    standfirst: [
      "A fashion house is defined by more than the garments it presents. Its identity is shaped by the decisions behind them: what it chooses to create, what it chooses to leave out, how it understands material and form, and the principles it refuses to compromise.",
      "BHUNIA is being shaped around this idea.",
      "Its direction is not simply to participate in the business of clothing, but to develop a distinct point of view within fashion. One informed by structure, proportion, material understanding and purposeful restraint. A house where design is considered rather than hurried, where distinction is developed rather than added as decoration, and where every decision is expected to have a reason.",
      "This is a vision in development. Its identity will be defined not by claims, but by the consistency with which its principles are put into practice.",
    ],
    image: "objects",
    imageAlt: "A composed arrangement of objects on a plain surface in soft light.",
    breakImage: "weave",
    breakAlt: "A close view of a woven textile surface.",
    pullQuote: "A direction, not a destination. A perspective, continually taking form.",
    variant: "house",
    sections: [
      {
        heading: "The Beginning of a Perspective",
        paragraphs: [
          "Fashion moves through changing tastes, references and expressions. Yet beyond the movement of trends, clothing remains a language through which people shape identity and presence.",
          "BHUNIA begins with an interest in that language.",
          "The intention is to approach fashion through a more considered relationship between the human form, the structure of a garment and the character of its material. A silhouette should have purpose. A detail should contribute to the whole. A visual decision should be supported by the way a garment is made and experienced.",
          "This perspective does not require every design to be quiet, nor does it demand simplicity for its own sake. A design may be understated or expressive, restrained or unconventional; what matters is whether its form, material and purpose belong together.",
          "The aim is to build a fashion house with a recognisable point of view—one that can evolve without losing its sense of direction.",
        ],
      },
      {
        heading: "Experience & Continuity",
        paragraphs: [
          "The story behind BHUNIA is connected to a longer family experience in clothing.",
          "The family’s involvement in the clothing trade began in 1998, working with fabrics and ready-made garments. That history provides a point of continuity: an experience of clothing not only as an image, but as something selected, handled, understood and brought into everyday life.",
          "It is important to distinguish that family history from the identity of BHUNIA itself. The year 1998 marks the beginning of the family’s clothing trade; it is not presented as BHUNIA’s founding year.",
          "For BHUNIA, continuity does not mean repeating the past. It means carrying forward an appreciation of clothing while developing an independent design language for the future.",
          "Experience can inform judgement, but it does not replace the need for new thinking. A fashion house must establish its own standards, make its own decisions and earn its identity through its work.",
        ],
      },
      {
        heading: "A Design Philosophy",
        paragraphs: [
          "BHUNIA’s creative direction is built around five connected principles.",
          "**Architectural Form**",
          "Form begins with structure. Proportion, volume, balance and silhouette determine how a garment relates to the body and occupies space. Architectural thinking offers a way to consider these relationships with precision—not to turn clothing into architecture, but to understand how elements work together as a whole.",
          "**Practical Luxury**",
          "Luxury should not depend on appearance alone. It should be considered through the experience of wearing a garment: its fit, comfort, material, construction and finishing. Visual refinement matters, but it must work alongside function.",
          "**Restrained Expression**",
          "Restraint is a decision, not an absence of imagination. It is the ability to recognise when a design has achieved what it needs to achieve. Decoration, detail and visual complexity must contribute to the idea rather than compete with it.",
          "**Material Intelligence**",
          "Material is not a surface chosen after a design has been imagined. Its texture, weight, structure, drape and behaviour influence what a garment can become. Understanding material is therefore part of the design process itself.",
          "**Purposeful Distinction**",
          "A design should have a reason to exist. Its identity should emerge from the relationship between form, material, construction and expression—not from novelty alone. Distinction is strongest when it is coherent.",
          "Together, these principles form a direction rather than a fixed formula. They offer a basis for evaluating ideas while leaving room for experimentation and change.",
        ],
      },
      {
        heading: "Beyond Conventional Fashion",
        paragraphs: [
          "BHUNIA does not intend to define success only through the volume of products presented or the speed at which new designs appear.",
          "Its proposed approach places greater emphasis on considered selection. Not every concept needs to become a collection, and not every design belongs within the identity of the house. An idea must be examined for its construction, material relationship, function and coherence with the wider creative direction.",
          "This selectivity is intended to apply to the work first.",
          "BHUNIA also intends to develop an application-led approach to access, rather than relying on a conventional open-cart retail model. The purpose is to create a more deliberate relationship between a release and the people seeking to acquire it.",
          "Such a model carries a responsibility. Selection must be guided by clear, published and consistently applied criteria. It should not become arbitrary, misleading or a means of treating people unequally. The process, conditions and responsibilities must be understandable before anyone applies.",
          "The ambition is not exclusivity as a performance. It is a more considered way of bringing a design and its eventual owner together.",
        ],
      },
      {
        heading: "The Meaning of an Edition",
        paragraphs: [
          "An edition is more than a number attached to a product. It represents a decision about how a design enters the world and how its identity is preserved.",
          "BHUNIA’s intended edition principle is straightforward: once a particular design has sold out, that exact design will not be reproduced as a new edition.",
          "This principle gives each design a defined place in the house’s creative history. It also makes accuracy important. An edition should be represented honestly, and information about its quantity or availability should never be suggested without a verified basis.",
          "The house intends to develop an ownership record that can acknowledge an edition without making private ownership public. The emphasis is on the identity of the edition and its place within the house—not on displaying the personal details of its owner.",
          "The meaning of an edition therefore rests on two responsibilities: respecting the distinct identity of the design and respecting the privacy of the person who owns it.",
          "The details of any future registry and its public information will depend on a reliable system and clearly defined privacy standards.",
        ],
      },
      {
        heading: "A Direction, Not a Destination",
        paragraphs: [
          "A fashion house cannot establish a lasting identity through a statement alone. It must develop that identity through repeated decisions, through the work it releases and through the standards it maintains when those decisions become difficult.",
          "BHUNIA’s ambition is to grow into an independent Indian fashion house with a clear creative identity and an international outlook. That ambition is a direction to work towards, not a claim about an established international presence.",
          "The future of the house will depend on its ability to bring thought and execution closer together: to understand material before using it, to give form a purpose, to respect cultural meaning, and to distinguish lasting creative decisions from temporary attention.",
          "There will be ideas that do not proceed. There will be designs that do not meet the house’s standards. There will be moments when restraint requires leaving something unfinished—or leaving it out entirely.",
          "These are not interruptions to the vision. They are part of how it is developed.",
          "BHUNIA is being shaped one decision at a time: through a respect for experience, an independent approach to design and a belief that distinction must be earned through the work itself.",
          "**A direction, not a destination. A perspective, continually taking form.**",
        ],
      },
    ],
    references: [
      {
        href: "https://www.moma.org/momaorg/shared/flattened_pages/moma_learning/themes/minimalism/",
        label: "MoMA, Minimalism.",
      },
      {
        href: "https://exhibitions.fitnyc.edu/minimalism-maximalism/",
        label: "FIT Museum, Minimalism/Maximalism.",
      },
      {
        href: "https://tenprinciples.design/",
        label: "Dieter Rams, Ten Principles for Good Design.",
      },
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
  const text = [...a.standfirst, ...a.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(
    " ",
  );
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
}
