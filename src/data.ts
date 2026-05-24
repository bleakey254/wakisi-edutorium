/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Article, Designer, Edition } from "./types";

export const EDITIONS: Edition[] = [
  {
    id: "014",
    number: "Issue No. 014",
    season: "Spring / Summer",
    year: "2024",
    title: "The Silence of Form",
    price: 24.00,
    isAvailable: true,
  },
  {
    id: "013",
    number: "Issue No. 013",
    season: "Autumn / Winter",
    year: "2023",
    title: "Tactile Realism",
    price: 24.00,
    isAvailable: true,
  },
  {
    id: "012",
    number: "Issue No. 012",
    season: "Spring / Summer",
    year: "2023",
    title: "Brutalist Botany",
    price: 20.00,
    isAvailable: false,
  }
];

export const ARTICLES: Article[] = [
  {
    id: "neg-space",
    title: "The Language of Negative Space",
    subtitle: "How void defines the poetry of minimalist physical environments.",
    category: "Feature Article",
    issue: "014",
    author: "Elena Rostova",
    readTime: "8 min read",
    summary: "Exploring the intersection of brutalist architecture and soft interior textures. We sit down with three visionaries rethinking the way we interact with minimalist environments in the digital age.",
    content: [
      "To understand negative space is to listen to the silence between the spoken words. In architectural design, void is not merely the absence of structure; it is a deliberate canvas. When light strikes a concrete pillar, the shadow it casts is as material as the stone itself.",
      "The contemporary obsession with filling every square inch of physical and digital space has led to a profound visual exhaustion. By reclaiming the void, we invite stillness. We create rooms that do not demand attention, but rather offer a sanctuary for thought.",
      "Philosopher Kitaro Nishida spoke of 'absolute nothingness'—a place where consciousness finds its home. Modern interior architecture translates this by setting grand walls with vast open areas, allowing light to form shifting geometric murals throughout the day.",
      "In the digital realm, negative space acts as the visual breathing room that guides the eye with gentle authority. Without whitespace, a layout collapses into chaotic static. With it, we establish a clean, sacred cadence where each element holds heavy, intentional gravity."
    ],
    pullQuote: "Design is not what it looks like and feels like. Design is how it works through the silence of form.",
    imageUrl: "/src/assets/images/editorial_cover_1779660549509.png",
    accentColor: "#5A5A40",
  },
  {
    id: "brutalism-kyoto",
    title: "Brutalism in Kyoto",
    subtitle: "A silent conversation between harsh concrete and weathered cedar.",
    category: "Article 01",
    issue: "014",
    author: "Kenji Tanaka",
    readTime: "6 min read",
    summary: "Analyzing Kyoto's hidden mid-century modern concrete temples, where traditional Zen landscape gardens collide with raw post-war brutalism.",
    content: [
      "In the quiet northern hills of Kyoto, the raw texture of board-formed concrete stands beside pristine moss beds. This juxtaposition seems shocking at first, yet it reveals a shared philosophy of impermanence and brutal honesty of material.",
      "Zen Buddhism teaches that beauty lies in the unadorned, the raw, and the authentic. Brutalism—from 'béton brut'—shares this exact obsession with structural truth. Concrete is left unmodified, displaying the grain of the wooden frameworks that held it in place during its fluid state.",
      "As rainwater streaks down the concrete hulls, moss grows inside the microscopic fissures. The building does not resist time; it collaborates with it. This integration of the artificial and the organic creates an overwhelming sense of ancient serenity."
    ],
    pullQuote: "Materials are not submissive; they speak their own rough language if we are patient enough to listen.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    accentColor: "#4A524A",
  },
  {
    id: "texture-grain",
    title: "Texture & Grain",
    subtitle: "A return to the tactile intimacy of natural fibers and raw plaster.",
    category: "Article 02",
    issue: "014",
    author: "Saskia Thorne",
    readTime: "5 min read",
    summary: "A sensory investigation into why minimalist interiors are pivoting from glossy glass towards highly textured plaster walls and organic wool wraps.",
    content: [
      "For a decade, the digital dream promised us smooth, frictionless glass surfaces. We touched flat screens and stared at perfectly glossy tables. But the hand craves friction. Humans have an evolutionary history entwined with bark, stone, and woven reeds.",
      "The sudden resurgence of textured lime plaster wall finishes is a physical rebellion. When light washes over uneven clay, it creates subtle micro-shadows that make a room feel alive, warm, and profoundly grounded.",
      "This tactile realism grounds us in a world that is becoming increasingly ephemeral. Reclaimed oak pieces, rough-spun linen, and coarse hand-thrown clay mugs offer tactile anchor points throughout our daily rituals."
    ],
    pullQuote: "A room with smooth walls is a room that refuses to hold onto light. Grain is where the shadows live.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    accentColor: "#7A6F5D",
  },
  // Issue 13 articles
  {
    id: "tactile-realism",
    title: "The Architecture of Whispers",
    subtitle: "Investigating the quiet works of northern European minimalist masters.",
    category: "Feature Article",
    issue: "013",
    author: "Nils Vanhoutte",
    readTime: "9 min read",
    summary: "A deep dive into how quiet timber structures and light wells create spiritual spaces without using columns or grand facades.",
    content: [
      "High in the Danish archipelago, small timber shelters stand quietly on sandy dunes. Visually simple, they are masterclasses of spatial economy and daylight orchestration.",
      "The window is no longer just an opening; it is a carefully calibrated funnel. By painting the inner frames in chalky white and setting them deep into the wood, light is softened and scattered, turning even the greyest northern winter day into a warm interior glow."
    ],
    pullQuote: "A whispering room says far more than one that screams. Silent spaces hold our deepest thoughts.",
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    accentColor: "#55524E",
  },
  {
    id: "clay-hands",
    title: "Clay, Kiln, Landscape",
    subtitle: "Rethinking studio pottery as a micro-architectural practice.",
    category: "Article 01",
    issue: "013",
    author: "Akihiro Sato",
    readTime: "7 min read",
    summary: "Reflecting on how contemporary potters treat the vessel as a model of a physical habitation room.",
    content: [
      "A ceramic plate is a horizontal plane; a bowl is a curved wall. To take clay from the riverbank and shape it is to engage in a primitive form of civil engineering.",
      "When we hold an hand-fired bowl, we aren't just holding a container. We are holding a miniature volume of captured space, framed by ash-speckled clay."
    ],
    pullQuote: "Every vessel is an architecture in miniature, enclosing a sacred void.",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    accentColor: "#807060",
  }
];

export const DESIGNERS: Designer[] = [
  {
    id: "tadao-ando",
    name: "Tadao Ando",
    discipline: "Architect",
    location: "Osaka, Japan",
    bio: "A self-taught master architect known for his masterful use of raw concrete, dramatic daylighting, and profound Zen spatial dynamics.",
    philosophy: "Merging architecture with natural elements—wind, water, and sun—to elevate human spirituality in the built environment.",
    works: ["Church of the Light (Ibaraki)", "Chichu Art Museum (Naoshima)", "Saka no Ue no Kumo Museum (Matsuyama)"],
    quote: "If you give people nothingness, they can ponder what can be achieved from that nothingness."
  },
  {
    id: "kenya-hara",
    name: "Kenya Hara",
    discipline: "Graphic Designer / Author",
    location: "Tokyo, Japan",
    bio: "The legendary graphic designer, art director of MUJI, and theorist who introduced 'Emptiness' (Shiro) as a core Japanese design paradigm.",
    philosophy: "Emptiness is not 'nothingness.' It is a design state of potentiality, allowing the user's mind to fully inhabit and complete the form.",
    works: ["MUJI Art Direction", "Designing Design (Book)", "Subtle (Paper Exhibition)"],
    quote: "White is not a color. It is a state of sensitive susceptibility."
  },
  {
    id: "john-pawson",
    name: "John Pawson",
    discipline: "Interior / Architectural Designer",
    location: "London, UK",
    bio: "The British design icon who spent decades refining the minimalist method across private homes, galleries, and Cistercian monasteries.",
    philosophy: "Eliminating the superfluous until what remains is purely about light, mass, structure, and the peaceful flow of human life.",
    works: ["Nový Dvůr Monastery (Czech Republic)", "The Design Museum (London)", "Calvin Klein Flagship Store (New York)"],
    quote: "Minimalism is not the lack of something. It is the perfect amount of something."
  },
  {
    id: "dieter-rams",
    name: "Dieter Rams",
    discipline: "Industrial Designer",
    location: "Kronberg, Germany",
    bio: "The legendary head of design at Braun whose Ten Principles for Good Design became the universal gospel of functionalist minimalism.",
    philosophy: "Good design is as little design as possible. Concentrating on essential aspects so that products are useful, pure, and eternal.",
    works: ["Braun SK4 Radio Phenom", "606 Universal Shelving System", "Braun ET66 Calculator"],
    quote: "Less, but better."
  }
];
