export type PlateVariant =
  | 'moonmist'
  | 'moonlight'
  | 'rosebella'
  | 'lumina'
  | 'cocomilo'
  | 'vasudha'
  | 'panchatantra'
  | 'botanical'
  | 'flora'
  | 'vespera'
  | 'aura'
  | 'rubi'
  | 'alora'
  | 'konark'
  | 'odisha'
  | 'dance'
  | 'pickthelooks'
  | 'canva'
  | 'campaign'
  | 'cinema'
  | 'storybook_spread'
  | 'kindness'
  | 'creativity_book'
  | 'affirmations';

export interface OriginalCharacter {
  id: string;
  name: string;
  universe: string;
  role: string;
  palette: string[];
  imageUrl?: string;
  plateVariant: PlateVariant;
  personality: string;
  visualIdentity: string;
  costumeAndAccessories: string;
  expressionsAndPoses: string;
  consistencyNotes: string;
}

export interface StorybookItem {
  id: string;
  index: string;
  title: string;
  seriesOrFocus: string;
  statusNote: string;
  imageUrl?: string;
  plateVariant: PlateVariant;
  summary: string;
  characters: string;
  aesthetic: string;
  productionShowcase: string[];
}

export interface GalleryWork {
  id: string;
  title: string;
  collection: string;
  series: string;
  technique: string;
  aspect: 'portrait' | 'landscape' | 'square';
  imageUrl?: string;
  plateVariant: PlateVariant;
  notes: string;
}

export interface VideoCategoryProject {
  id: string;
  category:
    | 'Cinematic Experiments'
    | 'Character Animation'
    | 'Fantasy Film Development'
    | 'Storybook Animation'
    | 'AI Video Production';
  title: string;
  disciplineFocus: string;
  aspectLabel: string;
  placeholderStatus: string;
  concept: string;
  pipeline: string[];
  cameraAndLightingNotes: string[];
  imageUrl?: string;
  plateVariant: PlateVariant;
}

export const ARTIST_PROFILE = {
  fullName: 'Prerana Kailash Pattnaik',
  shortName: 'Prerana Pattnaik',
  roles: [
    'Generative AI Creative Specialist',
    'AI Visual Development Artist',
    'AI Creative Producer',
    'Illustrator & Creative Director',
  ],
  philosophy:
    'Every creation begins with imagination. Through art, storytelling, design, and Generative AI, I transform ideas into visual worlds that inspire, connect, and unfold into stories.',
  email: 'preranapattnaik4@gmail.com',
  instagramUrl: 'https://www.instagram.com/petals.illustrations/',
  instagramHandle: '@petals.illustrations',
  instagramBio: [
    '🎨 Self-taught artist (✿❛◡❛)',
    '🤎 Every creation holds a piece of me.',
    '🌸 Illustrations • Art • Imagination',
  ],
  studioUrl: 'https://petalscreativestudio.com/',
  linkedinUrl: 'https://www.linkedin.com/in/prerana-pattnaik/',
  heroPortrait: '/src/assets/images/hero_creative_director_1797057872522.jpg',
};

export const PORTFOLIO_NAV_LANDMARKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'creative-expertise', label: 'Creative Expertise' },
  { id: 'skills-summary', label: 'Skills Summary' },
  { id: 'process', label: 'Creative Process' },
  { id: 'tools', label: 'AI Tools' },
  { id: 'video-animation', label: 'AI Video & Animation' },
  { id: 'my-projects', label: 'My Projects' },
  { id: 'creative-projects', label: 'My Startup (PETALS)' },
  { id: 'education', label: 'Education' },
  { id: 'artistic-journey', label: 'Artistic Journey' },
  { id: 'contact', label: 'Contact' },
];

export const ARTISTIC_JOURNEY_HIGHLIGHTS = [
  {
    title: 'Hand-Drawn Sketchbooks & Watercolor Craft',
    medium: 'Traditional Sketchbook · Pencil, Watercolor & Signature Edition',
    imageUrl: '/src/assets/images/artistic_journey_sketch.webp',
    plateVariant: 'botanical' as PlateVariant,
    note: 'Crafting emotionally resonant storybooks, character designs, and hand-drawn illustrations that bring magical worlds to life.',
  },
  {
    title: 'Traditional Folk & Cultural Expression',
    medium: 'Pattachitra-Inspired Storytelling & Mineral Tones',
    imageUrl: '/src/assets/images/panchatantra_pattachitra_1797059165591.jpg',
    plateVariant: 'panchatantra' as PlateVariant,
    note: 'Drawing inspiration from heritage linework, ornamental borders, and rhythmic narrative panels.',
  },
  {
    title: 'Watercolor & Gouache Visual Experiments',
    medium: 'Translucent Washes & Opaque Gouache Highlights',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina' as PlateVariant,
    note: 'Translating the warmth of hand-painted picture books into cohesive AI-assisted visual development workflows.',
  },
];

export const PETALS_STUDIO_DATA = {
  name: 'PETALS Creative Studio',
  role: 'Founder & Creative Director',
  tagline: 'Crafting illustrated stories that unfold like petals, blooming layer by layer.',
  websiteUrl: 'https://petalscreativestudio.com/',
  masterPaintingStyle:
    'Hand-painted watercolor and gouache hybrid technique featuring translucent watercolor washes, painterly paper textures, delicate details, and opaque gouache highlights.',
  pillars: [
    'Creative Direction & Studio Identity',
    'Original Fantasy Universes & Worldbuilding',
    'AI-Generated Illustrations & Character Development',
    'Watercolor & Gouache-Inspired Visual Craft',
    'Storybook Creation & Digital Publishing Exploration',
    'AI Cinematic Production & Creator Studio Workflows',
  ],
};

export const FANTASY_UNIVERSES = [
  {
    id: 'rosebella-saga',
    index: 'A',
    title: 'RoseBella – The Crystal Rose Saga',
    featuredStory: 'Crystal Rose – The Crystal Rose: Beneath the Whispering Waves',
    subtitle: 'Original Interconnected Underwater Fantasy Universe',
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella' as PlateVariant,
    overview:
      'An interconnected original fantasy saga set across luminous underwater kingdoms, centering on RoseBella and the mystery of the Crystal Rose beneath the whispering waves.',
    creativeElements: [
      'Mermaid characters and aquatic royal lineages',
      'Magical underwater kingdoms and luminous coral sanctuaries',
      'Family relationships and unspoken bonds',
      'Forgotten memories and ancient underwater magic',
      'Mysteries, emotional conflicts, and redemption arcs',
      'Interconnected long-form worldbuilding and visual lore',
    ],
  },
  {
    id: 'moonlight-veils-moonmist',
    index: 'B',
    title: 'Moonlight Veils – The MoonMist Series',
    featuredStory: 'Original Fantasy Storytelling Universe under PETALS Creative Studio',
    subtitle: 'Twilight Botanical Worldbuilding & Cinematic Visual Exploration',
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist' as PlateVariant,
    overview:
      'An atmospheric fantasy realm shaped under PETALS Creative Studio—blending nocturnal silver mist, botanical lore, original characters, and painterly cinematic visual development.',
    creativeElements: [
      'Enchanted twilight worldbuilding and silver-mist canopies',
      'Original fantasy characters including Lunaria and Alora',
      'Illustrated episodic storytelling and lore keys',
      'Character costume, lantern, and veil look-development',
      'Cinematic lighting studies and motion concept explorations',
      'Consistent watercolor-and-gouache fantasy aesthetic',
    ],
  },
];

export const ORIGINAL_CHARACTERS: OriginalCharacter[] = [
  {
    id: 'char-lunaria',
    name: 'Lunaria',
    universe: 'MoonMist Series',
    role: 'Celestial Keeper & Luminous Guide',
    palette: ['#DCE6E2', '#1B372B', '#D9C3A3'],
    imageUrl: '/src/assets/images/gallery_fantasy_character_1797057871814.jpg',
    plateVariant: 'moonlight',
    personality: 'Serene, observant, deeply attuned to nocturnal rhythms and forgotten echoes of the forest.',
    visualIdentity: 'Silvery-luminous hair catching moonlight, calm poised gaze, surrounded by drifting starlight motes.',
    costumeAndAccessories: 'Translucent moonlight veil drapery layered over sage-botanical embroidered robes with a warm copper sanctuary lantern.',
    expressionsAndPoses: 'Quiet contemplative stillness, gentle lantern-bearing posture, serene watchful expressions.',
    consistencyNotes: 'Preserve flowing translucent veil layers, botanical filigree patterns, and warm copper lantern focal contrast.',
  },
  {
    id: 'char-rosebella',
    name: 'RoseBella',
    universe: 'The Crystal Rose Saga',
    role: 'Protagonist of Beneath the Whispering Waves',
    palette: ['#5A9E96', '#F3D1C9', '#FAF8F4'],
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
    personality: 'Compassionate, resilient, guided by emotional truth while uncovering forgotten memories and ancient ocean magic.',
    visualIdentity: 'Ethereal mermaid presence rendered in seafoam-emerald washes and soft luminous rose highlights.',
    costumeAndAccessories: 'Crystal rose emblem, sea-pearl accents, iridescent fin drapery moving naturally in underwater currents.',
    expressionsAndPoses: 'Graceful buoyant swimming silhouettes, tender reflective glances toward the Crystal Rose relic.',
    consistencyNotes: 'Maintain watercolor-gouache underwater translucency and delicate crystal-rose glow motif.',
  },
  {
    id: 'char-flora',
    name: 'Flora',
    universe: 'Flora: Whispers in the Wind',
    role: 'Botanical Storyteller',
    palette: ['#6F8A75', '#E8D8C4', '#C47D5B'],
    plateVariant: 'flora',
    personality: 'Gentle, curious, and quietly attentive to the hidden language of leaves, petals, and passing breezes.',
    visualIdentity: 'Soft earthy watercolor warmth with wind-swept hair and delicate wildflower silhouettes.',
    costumeAndAccessories: 'Layered meadow-linen tunic, woven botanical ribbon, and pressed-flower satchel.',
    expressionsAndPoses: 'Listening intently with tilted head, flowing wind-carried scarf poses, gentle smiling expressions.',
    consistencyNotes: 'Keep natural wind motion lines and soft sage-and-blush watercolor wash harmony.',
  },
  {
    id: 'char-vespera',
    name: 'Vespera',
    universe: 'Original Fantasy Character Study',
    role: 'Dusk & Twilight Persona',
    palette: ['#232D2B', '#8E7391', '#D9C3A3'],
    plateVariant: 'vespera',
    personality: 'Poised, enigmatic, and introspective—embodying the quiet transition between sunset amber and evening shadow.',
    visualIdentity: 'Deep twilight tones balanced with luminous ivory and subtle antique gold gouache highlights.',
    costumeAndAccessories: 'Structured evening cloak, crescent-inspired filigree pin, layered nocturnal folds.',
    expressionsAndPoses: 'Three-quarter profile turnarounds, poised dramatic stillness, subtle raised brow and calm gaze.',
    consistencyNotes: 'Preserve high-contrast dusk lighting and crisp cloak silhouette without drifting into dark sci-fi neon.',
  },
  {
    id: 'char-aura',
    name: 'Aura',
    universe: 'Starberry Skies',
    role: 'Dreamer of Starlit Horizons',
    palette: ['#E9C5C7', '#7F8FA6', '#FAF8F4'],
    plateVariant: 'aura',
    personality: 'Imaginative, hopeful, and wonder-filled—seeing constellations woven inside everyday twilight clouds.',
    visualIdentity: 'Soft berry-blush and twilight-indigo watercolor washes sprinkled with delicate gouache starlight specks.',
    costumeAndAccessories: 'Airy starberry-toned layered shawl, delicate celestial hairpin, softly glowing keepsake.',
    expressionsAndPoses: 'Upward sky-gazing silhouettes, joyful wonder, expressive open-hand gestures.',
    consistencyNotes: 'Keep storybook watercolor softness and dreamy pastel harmony.',
  },
  {
    id: 'char-rubi',
    name: 'Rubi',
    universe: 'Original Character Development',
    role: 'Warm-Toned Heroine Concept',
    palette: ['#9E3B33', '#E8D5B7', '#1C2621'],
    plateVariant: 'rubi',
    personality: 'Spirited, expressive, and steadfast—radiating warmth and courage in every scene.',
    visualIdentity: 'Rich ruby-terracotta accents anchored against warm ivory and deep forest contrast.',
    costumeAndAccessories: 'Tailored crimson-copper wrap, heirloom brooch, textured woven sash.',
    expressionsAndPoses: 'Confident stride studies, expressive brow and smile sheet, dynamic cloak turnarounds.',
    consistencyNotes: 'Maintain warm mineral-pigment ruby tones without oversaturated digital neon.',
  },
  {
    id: 'char-lumina',
    name: 'Lumina',
    universe: "Children's Storybook Series",
    role: 'Age 8 Protagonist — The Forest That Forgot to Smile',
    palette: ['#6F8567', '#F2E7D5', '#C27E4D'],
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    personality: 'Kind-hearted, observant, and quietly brave 8-year-old explorer accompanied by Pip the squirrel.',
    visualIdentity: 'Warm watercolor storybook child proportions, tousled wavy brown hair, rosy cheeks, curious bright eyes.',
    costumeAndAccessories: 'Soft sage-green hooded cloak over striped knit sweater, small crossbody satchel, mossy ankle boots.',
    expressionsAndPoses: 'Kneeling beside forest roots with Pip, gentle wonder, encouraging smiles, expressive storybook gestures.',
    consistencyNotes: 'Strict age-8 proportions, sage cloak + crossbody bag silhouette, hand-painted watercolor picture-book style.',
  },
  {
    id: 'char-coco',
    name: 'Coco',
    universe: 'Coco & Milo',
    role: 'Original Children’s Bird Protagonist',
    palette: ['#F2B8A2', '#FAF2E6', '#E58A9B'],
    imageUrl: '/src/assets/images/coco_milo_storybook_1797059165520.jpg',
    plateVariant: 'cocomilo',
    personality: 'Affectionate, graceful, and joyful—bringing warmth and gentle charm to every woodland morning.',
    visualIdentity: 'Soft peach and cream plumage with delicate watercolor feather layering and expressive round eyes.',
    costumeAndAccessories: 'Defining signature pearl necklace and small pink flower accessory nestled beside her crown.',
    expressionsAndPoses: 'Perched affectionately beside Milo, cheerful head tilts, gentle wing gestures, joyful chirp expressions.',
    consistencyNotes: 'Never omit Coco’s peach-and-cream plumage, pearl necklace, or pink flower accessory.',
  },
  {
    id: 'char-milo',
    name: 'Milo',
    universe: 'Coco & Milo',
    role: 'Original Children’s Bird Companion',
    palette: ['#9D6B43', '#496852', '#F5EDE0'],
    imageUrl: '/src/assets/images/coco_milo_storybook_1797059165520.jpg',
    plateVariant: 'cocomilo',
    personality: 'Thoughtful, loyal, and protective companion—always ready with quiet encouragement and cozy humor.',
    visualIdentity: 'Warm caramel-brown feathers rendered in delicate layered brushstrokes.',
    costumeAndAccessories: 'Defining signature forest-green knitted scarf draped snugly around his neck.',
    expressionsAndPoses: 'Attentive side-by-side perches with Coco, curious head turns, warm reassuring expressions.',
    consistencyNotes: 'Always preserve Milo’s caramel-brown feather palette and forest-green scarf.',
  },
  {
    id: 'char-vasudha',
    name: 'Vasudha',
    universe: 'Indian Heritage Storytelling',
    role: 'Classical Indian Heritage Muse',
    palette: ['#C88A2E', '#7A3E1D', '#F5E9D3'],
    imageUrl: '/src/assets/images/vasudha_heritage_portrait_1797059165057.jpg',
    plateVariant: 'vasudha',
    personality: 'Dignified, rooted, and luminous—carrying the grace of Indian heritage, wisdom, and cultural storytelling.',
    visualIdentity: 'Classical Indian portrait aesthetic in warm golden, ochre, and deep amber watercolor-gouache tones.',
    costumeAndAccessories: 'Handwoven golden silk sari drapery, antique temple gold jewelry, fresh white jasmine blossoms in hair.',
    expressionsAndPoses: 'Poised classical three-quarter portraiture, serene thoughtful smile, dignified hand gestures.',
    consistencyNotes: 'Preserve golden-amber palette, classical portrait dignity, and authentic heritage adornment.',
  },
  {
    id: 'char-alora',
    name: 'Alora',
    universe: 'MoonMist Series',
    role: 'MoonMist Wanderer & Lore Character',
    palette: ['#738C82', '#EAE2D3', '#B46B43'],
    plateVariant: 'alora',
    personality: 'Adventurous yet poetic—navigating ancient mist-veiled paths across the MoonMist realm.',
    visualIdentity: 'Muted sage and antique ivory tones balanced by subtle copper lantern accents.',
    costumeAndAccessories: 'Layered traveler mantle, botanical clasp, twilight-woven sash.',
    expressionsAndPoses: 'Full-body turnaround studies, cautious forest traversal, expressive cloak silhouettes.',
    consistencyNotes: 'Keep cohesive alignment with MoonMist environment palette and watercolor-gouache brush texture.',
  },
];

export const CHILDRENS_STORYBOOKS: StorybookItem[] = [
  {
    id: 'book-lumina-forest',
    index: '01',
    title: 'Lumina – The Forest That Forgot to Smile',
    seriesOrFocus: "Lumina Children's Storybook Series",
    statusNote: 'Original Illustrated Storybook Concept & Visual Development',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    summary:
      'Following 8-year-old Lumina and her lively companion Pip the squirrel as they wander through a quiet woodland seeking why the forest lost its joyful warmth.',
    characters: 'Lumina (age 8) & Pip the Squirrel',
    aesthetic: 'Premium hand-painted watercolor & gouache children’s picture-book aesthetic',
    productionShowcase: [
      'Cover composition & title lockup studies',
      'Character consistency sheets for Lumina and Pip',
      'Double-page woodland spread pacing & typography zones',
    ],
  },
  {
    id: 'book-seeds-kindness',
    index: '02',
    title: 'The Little Seeds of Kindness',
    seriesOrFocus: 'Emotional Values & Children’s Storytelling',
    statusNote: 'Illustrated Storytelling Project (Concept & Visuals)',
    plateVariant: 'kindness',
    summary:
      'A tender picture-book journey showing young readers how small everyday acts of care bloom into enduring friendships and kinder communities.',
    characters: 'Woodland children & botanical motifs',
    aesthetic: 'Soft sage, warm ivory, and gentle blush watercolor washes',
    productionShowcase: [
      'Thematic storyboard arc for early readers',
      'Botanical border ornaments and spread pacing',
      'Emotional color-script progression from quiet soil to sunlit bloom',
    ],
  },
  {
    id: 'book-first-creativity',
    index: '03',
    title: 'My First Creativity Book',
    seriesOrFocus: 'Children’s Creativity & Activity Book',
    statusNote: 'Interactive Book Concept & Page Layout Design',
    plateVariant: 'creativity_book',
    summary:
      'An inviting creativity and guided imagination book crafted to nurture young children’s curiosity through drawing prompts, color exploration, and gentle storytelling.',
    characters: 'Guided creative prompts & whimsical spot illustrations',
    aesthetic: 'Tactile sketchbook paper aesthetic with approachable hand-painted accents',
    productionShowcase: [
      'Interactive activity page templates',
      'Spot illustrations and playful editorial typography',
      'Print-ready margin and framing layouts',
    ],
  },
  {
    id: 'book-believe-in-me',
    index: '04',
    title: 'I Believe in Me: Affirmations for Dreamers',
    seriesOrFocus: 'Inspirational Children’s Affirmation Book',
    statusNote: 'Illustrated Affirmation Book Concept',
    plateVariant: 'affirmations',
    summary:
      'An uplifting illustrated collection of daily affirmations helping young dreamers build confidence, self-compassion, and courage in their own unique voice.',
    characters: 'Dreamers, starlight motifs & botanical wreaths',
    aesthetic: 'Warm golden ivory, muted sage, and comforting gouache highlights',
    productionShowcase: [
      'Paired affirmation typography and focal illustration spreads',
      'Cohesive color palette for bedtime and morning reading',
      'Cover hierarchy and interior rhythm',
    ],
  },
  {
    id: 'book-coco-milo',
    index: '05',
    title: 'Coco & Milo',
    seriesOrFocus: 'Original Character-Driven Children’s Series',
    statusNote: 'Original Character IP & Illustrated Story Concept',
    imageUrl: '/src/assets/images/coco_milo_storybook_1797059165520.jpg',
    plateVariant: 'cocomilo',
    summary:
      'Heartwarming everyday adventures of two inseparable bird friends—Coco (peach-and-cream plumage with her pearl necklace and pink flower accessory) and Milo (caramel-brown feathers with his cozy green scarf).',
    characters: 'Coco & Milo',
    aesthetic: 'Charming hand-painted watercolor & gouache character art on warm ivory paper',
    productionShowcase: [
      'Strict character consistency sheets preserving Coco & Milo’s signature accessories',
      'Seasonal branch & blossom environment studies',
      'Dialogue-friendly page compositions for young readers',
    ],
  },
  {
    id: 'book-forest-forgot-smile',
    index: '06',
    title: 'The Forest That Forgot to Smile',
    seriesOrFocus: 'Companion Illustrated Storytelling Project · Lumina World',
    statusNote: 'Associated Worldbuilding & Visual Development Project',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'storybook_spread',
    summary:
      'Deepening the atmospheric woodland world surrounding Lumina’s journey—focusing on environmental mood shifts from slumbering moss groves to sun-dappled clearings.',
    characters: 'The Living Woodland, Lumina & Pip',
    aesthetic: 'Layered translucent forest washes and golden morning light shafts',
    productionShowcase: [
      'Environment moodboard & tonal progression script',
      'Sequential storyboard layouts mapping emotional beats',
      'Publishing-ready visual rhythm studies',
    ],
  },
];

export const PANCHATANTRA_STORY = {
  hindiTitle: 'शेर और चतुर खरगोश',
  englishTitle: 'The Lion and the Clever Rabbit',
  series: 'Panchatantra Illustrated Stories',
  style: 'Traditional Pattachitra-Inspired Art · 13-Scene Visual Storytelling',
  imageUrl: '/src/assets/images/panchatantra_pattachitra_1797059165591.jpg',
  description:
    'A classic Panchatantra fable reimagined through traditional Odisha Pattachitra-inspired painting aesthetics—combining rhythmic 13-scene visual storytelling, ornate floral borders, mineral-inspired pigments, and expressive folk-art character narration.',
  scenesOverview: [
    'Scenes 01–03: The proud lion’s decree & the anxious woodland council',
    'Scenes 04–06: The clever rabbit’s turn & a deliberate quiet journey',
    'Scenes 07–09: Arrival at the sunlit grove & the tale of a rival king',
    'Scenes 10–11: Approach to the ancient stone forest well',
    'Scenes 12–13: The reflection in the water & wisdom triumphing over force',
  ],
};

export const INDIAN_HERITAGE_COLLECTION = [
  {
    id: 'her-konark',
    title: 'Konark Sun Temple',
    subtitle: 'Architectural Stone Reliefs & Solar Chariot Motifs',
    plateVariant: 'konark' as PlateVariant,
    notes: 'Studying the carved sandstone wheels, geometric symmetry, and golden coastal light of Odisha’s iconic monument.',
  },
  {
    id: 'her-odisha',
    title: 'Odisha Traditional Crafts',
    subtitle: 'Pattachitra Scrollwork, Pipili Appliqué & Palm-Leaf Rhythm',
    plateVariant: 'odisha' as PlateVariant,
    notes: 'Celebrating handcrafted heritage borders, natural mineral palettes, and centuries-old narrative craft.',
  },
  {
    id: 'her-dance',
    title: 'Indian Classical Dance',
    subtitle: 'Mudras, Odissi Grace & Rhythmic Posture Studies',
    plateVariant: 'dance' as PlateVariant,
    notes: 'Capturing expressive hand gestures, flowing silk movement, and sculptural poise in painterly studies.',
  },
  {
    id: 'her-folk-myth',
    title: 'Folk Art & Indian Mythology',
    subtitle: 'Sacred Narratives & Cultural Visual Heritage',
    imageUrl: '/src/assets/images/panchatantra_pattachitra_1797059165591.jpg',
    plateVariant: 'panchatantra' as PlateVariant,
    notes: 'Bridging timeless Indian fables and mythological symbolism with contemporary generative visual development.',
  },
];

export const VISUAL_COLLECTIONS = [
  'All Collections',
  'Fantasy Character Concept Art',
  'Magical Environments & Landscapes',
  'Storybook & Children’s Illustrations',
  'Botanical & Floral Watercolors',
  'Indian Heritage & Folk Art',
  'Cinematic & Experimental Studies',
] as const;

export type VisualCollectionFilter = (typeof VISUAL_COLLECTIONS)[number];

export const VISUAL_GALLERY_WORKS: GalleryWork[] = [
  {
    id: 'vw-crystal-rose',
    title: 'Beneath the Whispering Waves',
    collection: 'Magical Environments & Landscapes',
    series: 'RoseBella – The Crystal Rose Saga',
    technique: 'PETALS Watercolor & Gouache Hybrid',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
    notes: 'Underwater kingdom key art featuring coral sanctuaries and the luminous Crystal Rose centerpiece.',
  },
  {
    id: 'vw-lunaria-veil',
    title: 'Lunaria of the Silver Canopy',
    collection: 'Fantasy Character Concept Art',
    series: 'Moonlight Veils – MoonMist',
    technique: 'Watercolor Washes & Opaque Gouache Light',
    aspect: 'portrait',
    imageUrl: '/src/assets/images/gallery_fantasy_character_1797057871814.jpg',
    plateVariant: 'moonlight',
    notes: 'Character study emphasizing translucent veil drapery, botanical embroidery, and warm lantern contrast.',
  },
  {
    id: 'vw-moonmist-forest',
    title: 'MoonMist Enchanted Clearing',
    collection: 'Magical Environments & Landscapes',
    series: 'Moonlight Veils – MoonMist',
    technique: 'Atmospheric Visual Development',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist',
    notes: 'Enchanted forest environment study exploring nocturnal mist layers and drifting petals.',
  },
  {
    id: 'vw-lumina-pip',
    title: 'Lumina & Pip in the Quiet Woods',
    collection: 'Storybook & Children’s Illustrations',
    series: 'Lumina – The Forest That Forgot to Smile',
    technique: 'Hand-Painted Watercolor Storybook Style',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    notes: 'Double-page picture-book mood study uniting warm sunlit canopy with mossy woodland foregrounds.',
  },
  {
    id: 'vw-coco-milo',
    title: 'Coco & Milo on the Blossom Branch',
    collection: 'Storybook & Children’s Illustrations',
    series: 'Coco & Milo',
    technique: 'Watercolor & Gouache Character Illustration',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/coco_milo_storybook_1797059165520.jpg',
    plateVariant: 'cocomilo',
    notes: 'Consistent character pairing preserving Coco’s pearl necklace and flower and Milo’s green scarf.',
  },
  {
    id: 'vw-vasudha',
    title: 'Vasudha — Golden Amber Portrait',
    collection: 'Indian Heritage & Folk Art',
    series: 'Indian Heritage Storytelling',
    technique: 'Classical Watercolor & Gouache Portraiture',
    aspect: 'portrait',
    imageUrl: '/src/assets/images/vasudha_heritage_portrait_1797059165057.jpg',
    plateVariant: 'vasudha',
    notes: 'Classical Indian portrait bathed in warm ochre, temple gold, and fresh jasmine accents.',
  },
  {
    id: 'vw-panchatantra',
    title: 'शेर और चतुर खरगोश | The Lion & the Clever Rabbit',
    collection: 'Indian Heritage & Folk Art',
    series: 'Panchatantra Illustrated Stories',
    technique: 'Odisha Pattachitra Folk-Art Aesthetic',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/panchatantra_pattachitra_1797059165591.jpg',
    plateVariant: 'panchatantra',
    notes: 'Traditional mineral-pigment scene composition with intricate floral lotus border.',
  },
  {
    id: 'vw-petals-roses',
    title: 'Garden Roses & Falling Petals',
    collection: 'Botanical & Floral Watercolors',
    series: 'petals.illustrations',
    technique: 'Cold-Press Botanical Watercolor',
    aspect: 'portrait',
    imageUrl: '/src/assets/images/petals_botanical_watercolor_1797059165370.jpg',
    plateVariant: 'botanical',
    notes: 'Personal botanical study celebrating organic water blooms, blush ivory tones, and sage foliage.',
  },
  {
    id: 'vw-sanctuary-arch',
    title: 'Threshold of Warm Light',
    collection: 'Cinematic & Experimental Studies',
    series: 'Visual Development & Film Look-Dev',
    technique: 'Anamorphic Atmospheric Concept Frame',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/cinema_ai_film_still_1797057874847.jpg',
    plateVariant: 'cinema',
    notes: 'Cinematic lighting experiment balancing cool forest fog against warm copper sanctuary glow.',
  },
  {
    id: 'vw-flora-sheet',
    title: 'Flora — Costume & Expression Sheet',
    collection: 'Fantasy Character Concept Art',
    series: 'Flora: Whispers in the Wind',
    technique: 'Character Turnaround & Watercolor Study',
    aspect: 'square',
    plateVariant: 'flora',
    notes: 'Expression exploration and wind-blown botanical scarf studies.',
  },
  {
    id: 'vw-vespera-study',
    title: 'Vespera — Twilight Silhouette Study',
    collection: 'Fantasy Character Concept Art',
    series: 'Original Character Studies',
    technique: 'Dusk Gouache & Ink Linework',
    aspect: 'square',
    plateVariant: 'vespera',
    notes: 'Exploring dignified nocturnal cloak geometry and warm-gold twilight rim lighting.',
  },
  {
    id: 'vw-aura-starberry',
    title: 'Aura — Starberry Skies Mood Plate',
    collection: 'Cinematic & Experimental Studies',
    series: 'Starberry Skies',
    technique: 'Pastel Watercolor & Starlight Gouache',
    aspect: 'square',
    plateVariant: 'aura',
    notes: 'Soft celestial gradient washes and dreamy storybook lighting tests.',
  },
];

export const VIDEO_EXPERIMENTS_CATEGORIES: VideoCategoryProject['category'][] = [
  'Cinematic Experiments',
  'Character Animation',
  'Fantasy Film Development',
  'Storybook Animation',
  'AI Video Production',
];

export const VIDEO_PROJECTS: VideoCategoryProject[] = [
  {
    id: 'vid-cinematic-experiments',
    category: 'Cinematic Experiments',
    title: 'The Copper Threshold — Lighting & Camera Exploration',
    disciplineFocus: 'AI Cinematic Storytelling · Camera & Lighting Study',
    aspectLabel: '2.39:1 Anamorphic Slate',
    placeholderStatus: 'Playable Video Placeholder — Motion Concept Slate Ready',
    concept:
      'Exploring atmospheric pacing, slow dolly push-ins, volumetric fog transitions, and acoustic score synchronization before final video rendering.',
    pipeline: ['Imagen Keyframes', 'Google Veo / Flow Motion Pass', 'Lyria Soundscape Sketch', 'DaVinci Resolve Grade'],
    cameraAndLightingNotes: [
      'Slow 24fps forward push-in establishing sanctuary depth.',
      'Warm copper archway illumination contrasted against cool twilight forest shadow.',
    ],
    imageUrl: '/src/assets/images/cinema_ai_film_still_1797057874847.jpg',
    plateVariant: 'cinema',
  },
  {
    id: 'vid-character-animation',
    category: 'Character Animation',
    title: 'Lunaria & Moonlight Veils — Cloth & Lantern Motion',
    disciplineFocus: 'Character Animation · Consistency & Secondary Motion',
    aspectLabel: '4:5 Portrait Motion Slate',
    placeholderStatus: 'Playable Video Placeholder — Awaiting Video File',
    concept:
      'Testing delicate silk veil drift, subtle eye-light blinks, and warm lantern sway while keeping Lunaria’s character identity consistent across frames.',
    pipeline: ['Character Consistency Reference', 'Kling / Runway Image-to-Video', 'Temporal Smoothing', 'Compositing'],
    cameraAndLightingNotes: [
      'Lock facial expression keys with soft diffused moonlight fill.',
      'Isolate fabric motion vectors for poetic, unhurried movement.',
    ],
    imageUrl: '/src/assets/images/gallery_fantasy_character_1797057871814.jpg',
    plateVariant: 'moonlight',
  },
  {
    id: 'vid-fantasy-film',
    category: 'Fantasy Film Development',
    title: 'RoseBella & MoonMist — Story Trailer & Scene Storyboards',
    disciplineFocus: 'AI-Generated Short Films · Fantasy Scene Animation & Trailers',
    aspectLabel: '16:9 Trailer Concept Slate',
    placeholderStatus: 'Playable Video Placeholder — Storyboard & Trailer Concept',
    concept:
      'Developing multi-shot fantasy trailers for PETALS universes—bridging underwater crystal currents and drifting MoonMist clearings through structured storyboards.',
    pipeline: ['Written Beat Sheet', 'Watercolor Look-Dev Keys', 'Luma / Google Veo Transitions', 'Lyria Ambient Score'],
    cameraAndLightingNotes: [
      'Underwater caustic light ripples across RoseBella’s coral sanctuary.',
      'Cross-dissolve cadence linking still watercolor plates to gentle motion.',
    ],
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
  },
  {
    id: 'vid-storybook-animation',
    category: 'Storybook Animation',
    title: 'Lumina & Coco & Milo — Living Picture-Book Pages',
    disciplineFocus: 'Children’s Animated Storytelling · Page-Turn Motion',
    aspectLabel: '16:9 Storybook Motion Slate',
    placeholderStatus: 'Playable Video Placeholder — Storybook Animation Study',
    concept:
      'Gently animating hand-painted watercolor spreads—rustling mossy ferns, fluttering songbird feathers, and dappled sunlight—without losing delicate paper grain.',
    pipeline: ['Layered Illustration Plates', 'Nano Banana / Imagen Style Match', 'Subtle Parallax & Motion', 'Gentle Narration'],
    cameraAndLightingNotes: [
      'Maintain authentic paper texture during camera pans.',
      'Warm, calming frame rates suited for children’s bedtime storytelling.',
    ],
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
  },
  {
    id: 'vid-ai-production',
    category: 'AI Video Production',
    title: 'Promotional Reels, Storyboards & Sound Experimentation',
    disciplineFocus: 'AI Promotional Videos · Storyboard & Audio-Visual Pipelines',
    aspectLabel: '16:9 Studio Production Reel',
    placeholderStatus: 'Playable Video Placeholder — Production Pipeline Study',
    concept:
      'Combining storyboard framing, camera choreography, generative visuals, and Lyria / Premiere Pro / After Effects audio-visual timing for studio teasers.',
    pipeline: ['Storyboard Composition', 'Google Flow & Veo Trials', 'After Effects Typography', 'Premiere & Audition Mix'],
    cameraAndLightingNotes: [
      'Rhythmic beat cutting aligned to minimalist acoustic cues.',
      'Consistent copper-and-ivory title cards closing each reel.',
    ],
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist',
  },
];

export const AI_VIDEO_TOOLS_EXPLORED = [
  'Google Veo',
  'Google Flow',
  'Kling',
  'Runway',
  'Luma',
  'Imagen',
  'Nano Banana',
  'Lyria',
];

export const CREATIVE_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Idea & Story Development',
    summary: 'Creative inspiration, concept exploration, emotional themes, and narrative world development.',
  },
  {
    step: '02',
    title: 'Creative Direction',
    summary: 'Curated moodboards, visual references, art direction standards, and harmonious color palettes.',
  },
  {
    step: '03',
    title: 'Character & World Development',
    summary: 'Original character design, worldbuilding lore, visual identity, and consistency reference sheets.',
  },
  {
    step: '04',
    title: 'AI Visual Generation',
    summary: 'Structured prompt engineering, generative image synthesis, and controlled visual experimentation.',
  },
  {
    step: '05',
    title: 'Refinement & Consistency',
    summary: 'Compositional balance, lighting keys, painterly watercolor-gouache details, and character fidelity.',
  },
  {
    step: '06',
    title: 'Multimedia Production',
    summary: 'Sequential storyboards, character motion studies, AI video generation, music, and sound pacing.',
  },
  {
    step: '07',
    title: 'Prototype & Deploy',
    summary: 'Interactive AI prototypes, Gemini API apps, rapid multimodal workflows, and live web deployment.',
  },
  {
    step: '08',
    title: 'Final Creative Delivery',
    summary: 'Cohesive illustrations, storybook spreads, concept trailers, brand visuals, and digital experiences.',
  },
];

export const TOOL_WORKFLOW_GROUPS = [
  {
    title: 'AI Image & Art Generation',
    subtitle: 'Models explored for visual synthesis, painterly look-dev, and artistic experimentation.',
    tools: ['Google Gemini', 'Google AI Studio', 'Imagen', 'Nano Banana', 'Adobe Firefly', 'Stable Diffusion'],
  },
  {
    title: 'AI Video & Animation',
    subtitle: 'Moving-image tools explored for scene motion, character tests, and cinematic storytelling.',
    tools: ['Google Veo', 'Google Flow', 'Kling', 'Runway', 'Luma'],
  },
  {
    title: 'Creative Design',
    subtitle: 'Design, digital painting, and publishing environments supporting illustration and brand craft.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Express', 'Canva', 'Figma', 'Krita'],
  },
  {
    title: 'Multimedia & Production',
    subtitle: 'Editing, motion compositing, audio refinement, and generative music tools explored in studio reels.',
    tools: ['DaVinci Resolve', 'Adobe Premiere Pro', 'After Effects', 'Adobe Audition', 'Lyria'],
  },
];

export const BRANDING_AND_DESIGN_ITEMS = [
  {
    id: 'brand-petals',
    kicker: 'Studio Identity',
    title: 'PETALS Creative Studio Branding',
    tagline: 'Watercolor Multicolored Petal Emblem · Copper Wordmark',
    plateVariant: 'botanical' as PlateVariant,
    description:
      'Complete visual identity uniting a hand-painted watercolor multicolored petal emblem above bold PETALS typography and copper CREATIVE STUDIO lettering beneath—anchored by warm ivory, muted sage, deep forest green, and copper accents.',
    deliverables: ['Official Watercolor Petal Logo', 'Editorial Typography & Color System', 'Website Creative Direction', 'Promotional Materials'],
  },
  {
    id: 'brand-pick-the-looks',
    kicker: 'Instagram Fashion Brand',
    title: 'PICK THE LOOKS',
    tagline: 'Ethnic • Elegant • Timeless',
    plateVariant: 'pickthelooks' as PlateVariant,
    description:
      'An Instagram fashion brand celebrating Indian ethnic fashion through curated visual moodboards, graceful styling narratives, social creatives, and editorial-grade promotional layouts.',
    deliverables: ['Fashion Moodboards', 'Ethnic Fashion Visual Concepts', 'Instagram Creatives', 'Editorial Promotional Design'],
  },
  {
    id: 'brand-canva-creator',
    kicker: 'Digital Assets & Templates',
    title: 'Canva Creator Portfolio',
    tagline: 'Original Watercolor Assets & Botanical Design Elements',
    plateVariant: 'canva' as PlateVariant,
    description:
      'A curated collection of original watercolor assets, botanical illustrations, stickers, seamless patterns, digital design elements, and editable creative templates crafted for visual storytellers.',
    deliverables: ['Original Watercolor Assets', 'Botanical Illustrations & Stickers', 'Seamless Patterns', 'Editable Creative Templates'],
  },
  {
    id: 'brand-campaigns',
    kicker: 'Campaign Visuals',
    title: 'Creative Campaigns & Graphic Experiments',
    tagline: 'Posters, Brand Visuals & AI-Assisted Concepts',
    plateVariant: 'campaign' as PlateVariant,
    description:
      'Exploratory graphic design combining typography, promotional posters, social media visuals, and AI-assisted advertising concepts that balance visual poise with clear communication.',
    deliverables: ['Promotional Posters', 'Social Media Creatives', 'AI-Assisted Ad Concepts', 'Graphic Design Experiments'],
  },
];

export const SKILLS_SUMMARY = {
  heading: 'Skills Summary',
  lead: 'Generative AI Creative Specialist focused on AI-powered visual development, creative production, animation, cinematic storytelling, and multimedia experiences.',
  groups: [
    {
      category: 'Generative AI & Prompt Engineering',
      items: [
        'AI Image Generation',
        'AI Video Generation',
        'Prompt Engineering',
        'Multimodal AI',
        'Generative AI Workflows',
        'Creative Experimentation',
        'AI-Assisted Content Creation',
      ],
    },
    {
      category: 'AI Visual Development',
      items: [
        'Character Design',
        'Character Consistency',
        'Concept Art',
        'Environment Design',
        'Worldbuilding',
        'Visual Storytelling',
        'Creative Composition',
        'Style Development',
      ],
    },
    {
      category: 'Generative AI Tools',
      items: [
        'Google Gemini',
        'Google Flow',
        'Google Veo',
        'Google Imagen',
        'Google AI Studio',
        'OpenAI Sora',
        'Midjourney',
        'Kling AI',
        'Seedance 2.0',
        'Leonardo AI',
        'Adobe Firefly',
        'OpenArt',
        'ElevenLabs',
      ],
    },
    {
      category: 'AI Video & Animation Production',
      items: [
        'AI Filmmaking',
        'Cinematic Video Generation',
        'Image-to-Video',
        'Text-to-Video',
        '2D Animation',
        'Motion Graphics',
        'Storyboarding',
        'Scene Development',
        'Visual Effects',
      ],
    },
    {
      category: 'Creative Direction & Design',
      items: [
        'Creative Direction',
        'Art Direction',
        'Visual Direction',
        'Brand Identity',
        'Creative Concept Development',
        'Digital Illustration',
        'Watercolor Art',
        'Graphic Design',
      ],
    },
    {
      category: 'Creative Software & Production',
      items: [
        'Adobe Photoshop',
        'Adobe After Effects',
        'Adobe Flash',
        'Wondershare Filmora',
        'KineMaster',
        'Canva',
        'Picsart',
      ],
    },
    {
      category: 'Creative Production & Execution',
      items: [
        'Visual Development Workflows',
        'AI-Assisted Storytelling',
        'Character Development',
        'Multimedia Production',
        'Video Editing',
        'AI Voice Generation',
        'Creative Asset Development',
        'End-to-End Creative Production',
      ],
    },
    {
      category: 'AI Creative Prototyping & Deployment',
      items: [
        'Google AI Studio',
        'Gemini API',
        'AI-Powered Application Development',
        'Rapid Prototyping',
        'Interactive AI Experiences',
        'Multimodal AI Prototypes',
        'Firebase Integration',
        'Prototype Deployment',
      ],
    },
  ],
};

export interface EducationCredential {
  id: string;
  index: string;
  type: 'degree' | 'certification';
  category: string;
  title: string;
  institutionOrIssuer: string;
  meta: string;
}

export const EDUCATION_CREDENTIALS: EducationCredential[] = [
  {
    id: 'mca-berhampur',
    index: '01',
    type: 'degree',
    category: 'Postgraduate Degree',
    title: 'Master of Computer Applications (MCA)',
    institutionOrIssuer: 'Berhampur University',
    meta: 'Berhampur University | 74% | 2009',
  },
  {
    id: 'ba-math-khalikote',
    index: '02',
    type: 'degree',
    category: 'Undergraduate Honours',
    title: 'B.A. Mathematics (Hons)',
    institutionOrIssuer: 'Khalikote (Auto) College',
    meta: 'Khalikote (Auto) College | 60% | 2006',
  },
  {
    id: 'adobe-genai-specialization',
    index: '03',
    type: 'certification',
    category: 'Specialization',
    title: 'Adobe',
    institutionOrIssuer: 'Adobe',
    meta: 'Generative AI for Creative Workflows Specialization',
  },
  {
    id: 'ibm-prompt-engineering',
    index: '04',
    type: 'certification',
    category: 'Certification',
    title: 'IBM',
    institutionOrIssuer: 'IBM',
    meta: 'Prompt Engineering for Generative AI: Build Better AI Prompts',
  },
  {
    id: 'ibm-creative-critical-thinking',
    index: '05',
    type: 'certification',
    category: 'Certification',
    title: 'IBM',
    institutionOrIssuer: 'IBM',
    meta: 'Solving Problems with Creative and Critical Thinking',
  },
  {
    id: 'ibm-genai-essentials',
    index: '06',
    type: 'certification',
    category: 'Certification',
    title: 'IBM',
    institutionOrIssuer: 'IBM',
    meta: 'Generative AI Essentials: From Fundamentals to Real-World Applications',
  },
  {
    id: 'google-startups-prompt-to-prototype',
    index: '07',
    type: 'certification',
    category: 'Startup School',
    title: 'Google for Startups',
    institutionOrIssuer: 'Google for Startups',
    meta: 'Google for Startups – Startup School: Prompt to Prototype',
  },
];

