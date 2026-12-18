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
  | 'affirmations'
  | 'dottie'
  | 'pip';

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
  universeIds?: string[];
  characterIds?: string[];
}

export type ProjectFilterGroup =
  | 'All Projects'
  | 'Fantasy Universes'
  | "Children's Books & Stories"
  | 'Character & Video';

export interface OriginalCreativeProject {
  id: string;
  number: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'All Projects'>;
  creativeFocus: string;
  summary: string[];
  creativeVision?: string;
  characterSections?: {
    heading: string;
    description?: string;
    details: string[];
  }[];
  creativeDevelopment: string[];
  aiAssistedWorkflow: string[];
  aiToolsAndTech: string[];
  plannedOutputs?: string[];
  portfolioPresentation: string;
  creativeSkills: string;
  projectStatus?: string;
  liveUrl: string;
  liveLabel?: string;
  imageUrl?: string;
  plateVariant: PlateVariant;
  relatedIllustrations?: {
    label: string;
    imageUrl?: string;
    plateVariant: PlateVariant;
  }[];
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
  { id: 'brand-editorial-projects', label: 'Brand & Editorial' },
  { id: 'storybooks', label: "Children's Books" },
  { id: 'experience', label: 'Experience' },
  { id: 'creative-projects', label: 'My Startup (PETALS)' },
  { id: 'education', label: 'Education & Certifications' },
  { id: 'achievements', label: 'Achievements & Recognition' },
  { id: 'artistic-journey', label: 'Artistic Journey' },
  { id: 'contact', label: 'Contact' },
];

export interface ExperienceRole {
  index: string;
  role: string;
  organization: string;
  employmentType?: string;
  focus: string;
  hasLogo?: boolean;
  logoType?: 'shecodesherways';
  logoUrl?: string;
  motto?: string;
  milestone?: {
    badge: string;
    title: string;
    program: string;
    description: string;
    highlightNote: string;
  };
  highlights: string[];
  skills?: string[];
  initiative?: {
    category: string;
    title: string;
    cohortStatus: string;
    tagline: string;
    description: string;
    points: string[];
  };
}

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    index: '01',
    role: 'Illustrator & Visual Artist',
    organization: 'petals.illustrations',
    employmentType: 'Independent Practice',
    focus: 'Personal Artist Brand & Botanical Sketchbook Practice',
    highlights: [
      'Self-taught artist crafting botanical and floral watercolors, hand-drawn character studies, and expressive watercolor-gouache explorations.',
      'Translate traditional hand-painted warmth and composition into cohesive digital illustration and storybook publishing workflows.',
    ],
    skills: [
      'Botanical Watercolor',
      'Character Studies',
      'Traditional Sketching',
      'Color Theory',
      'Storybook Illustration',
    ],
  },
  {
    index: '02',
    role: 'Generative AI Creative Specialist & Producer',
    organization: 'Visual Development & Rapid AI Prototyping',
    employmentType: 'Creative Production',
    focus: 'End-to-End AI Visual Pipelines & Publishing Concepts',
    highlights: [
      'Build 8-stage creative workflows across prompt engineering, character consistency sheets, children’s book page layouts, and AI video motion tests.',
      'Prototype and deploy interactive AI creative concepts using Google AI Studio and Gemini.',
    ],
    skills: [
      'Prompt Engineering',
      'Character Consistency',
      'AI Video Production',
      'Google AI Studio',
      'Visual Pipelines',
    ],
  },
  {
    index: '03',
    role: 'Founder & UX Designer | SheCodesHerWays',
    organization: 'SheCodesHerWays',
    employmentType: 'Part-time',
    focus: 'UX/UI Design, Visual Identity & Women Empowerment Initiatives',
    hasLogo: true,
    logoType: 'shecodesherways',
    logoUrl: '/src/assets/images/shecodesherways_logo.png',
    motto: 'Build Your Path · Lead Your Way · Leave Your Mark',
    milestone: {
      badge: 'Google for Startups · 2025',
      title: 'Google for Startups – Prompt to Prototype',
      program: 'Google for Startups: Startup School – Prompt to Prototype',
      description:
        'Selected for the Google for Startups: Startup School – Prompt to Prototype program (2025), gaining valuable exposure to AI-powered innovation, rapid prototyping, and startup development.',
      highlightNote: 'A proud milestone in the journey of SheCodesHerWays.',
    },
    highlights: [
      'Designed user-friendly interfaces and digital experiences.',
      'Created logos, posters, banners, and promotional graphics.',
      'Developed visual identity and branding materials.',
      'Designed digital creatives for social media and community initiatives.',
      'Applied UX principles, typography, colour theory, and visual composition.',
    ],
    skills: [
      'UX Design',
      'Graphic Design',
      'Logo Design',
      'Poster Design',
      'Branding',
      'Visual Communication',
    ],
    initiative: {
      category: 'Women Empowerment Program',
      title: 'Sangini Udaan : EmpowerFly',
      cohortStatus: 'Cohort 1 — Launching Soon',
      tagline: '“Empower Her to Fly Beyond Limits.”',
      description:
        'A supportive, women-led empowerment journey designed to help you rise with confidence and fly beyond limits.',
      points: [
        'Skill-building across tech, creativity, business, and leadership',
        'Mentorship and guided support from industry experts',
        'A supportive, inclusive women-led community',
        'AI-powered learning assistance to guide your journey',
        'A clear path from confusion to confidence and independence',
      ],
    },
  },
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
    title: 'Botanical & Floral Watercolors',
    medium: 'Cold-Press Botanical Studies · @petals.illustrations',
    imageUrl: '/src/assets/images/petals_botanical_watercolor_1797059165370.jpg',
    plateVariant: 'botanical' as PlateVariant,
    note: 'Exploring organic water blooms, delicate blush-ivory petals, and soothing botanical composition.',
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
    id: 'crystal-rose-saga',
    index: '01',
    title: 'The Crystal Rose Saga',
    featuredStory: 'Key Characters: RoseBella · Lumina · Vespera',
    subtitle: 'Original Fantasy Storytelling Universe',
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella' as PlateVariant,
    overview:
      'An interconnected fantasy universe exploring mermaids, magical kingdoms, family relationships, forgotten memories, ancient magic, mysteries, emotional conflicts and redemption.',
    creativeElements: [
      'Fantasy universe and story-world development',
      'Character concepts and visual identity',
      'Magical kingdom and environment exploration',
      'Character-led visual storytelling',
      'Fantasy illustrations and scene development',
      'Visual continuity across interconnected stories',
    ],
  },
  {
    id: 'moonlight-veils-moonmist',
    index: '02',
    title: 'Moonlight Veils: The MoonMist Series',
    featuredStory: 'Developed under PETALS Creative Studio',
    subtitle: 'Original Fantasy Universe',
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist' as PlateVariant,
    overview:
      'Explores imaginative fantasy storytelling through atmospheric visual environments, distinctive character concepts and illustrated story worlds.',
    creativeElements: [
      'Fantasy world and concept development',
      'Character visual development',
      'Atmospheric environment design',
      'Story-inspired illustration',
      'Colour palette and mood exploration',
      'Visual consistency across a fantasy series',
    ],
  },
  {
    id: 'aura-starberry-skies',
    index: '07',
    title: "Aura's Magical Journey in Starberry Skies",
    featuredStory: 'Original Children’s Fantasy Universe · Teaser',
    subtitle: 'Whimsical Worldbuilding & Animated Storytelling',
    plateVariant: 'aura' as PlateVariant,
    overview:
      'A whimsical fantasy world where candy cottages, floating clouds, magical friends and heartwarming adventures come to life—created to inspire wonder and imagination.',
    creativeElements: [
      'Whimsical fantasy worldbuilding',
      'Character and story development',
      'Candy-inspired fantasy environments',
      'Floating cloud and magical landscape concepts',
      'Original illustrated storybooks & fantasy art',
      'Teaser and animated storytelling exploration',
    ],
  },
];

export const ORIGINAL_CHARACTERS: OriginalCharacter[] = [
  {
    id: 'char-rosebella',
    name: 'RoseBella',
    universe: 'Project 01 · The Crystal Rose Saga',
    role: 'Key Character — The Crystal Rose Saga',
    palette: ['#5A9E96', '#F3D1C9', '#FAF8F4'],
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
    personality:
      'Rooted in emotional conflict, family relationships, forgotten memories, and redemption within the interconnected Crystal Rose Saga.',
    visualIdentity:
      'Ethereal mermaid heroine in luminous seafoam-emerald washes and delicate rose highlights.',
    costumeAndAccessories:
      'Crystal rose motif, pearl accents, and translucent underwater fin drapery.',
    expressionsAndPoses:
      'Character portraits, buoyant underwater motion poses, and story scene studies.',
    consistencyNotes:
      'Maintain interconnected Crystal Rose Saga visual continuity and painterly watercolor-gouache finish.',
  },
  {
    id: 'char-vespera',
    name: 'Vespera',
    universe: 'Project 01 · The Crystal Rose Saga',
    role: 'Key Character — The Crystal Rose Saga',
    palette: ['#232D2B', '#8E7391', '#D9C3A3'],
    plateVariant: 'vespera',
    personality:
      'Carries the mysteries, ancient magic, and quiet dramatic tension woven through The Crystal Rose Saga.',
    visualIdentity:
      'Dignified dusk and twilight palette balanced with antique gold and ivory highlights.',
    costumeAndAccessories:
      'Structured twilight mantle, celestial filigree details, and layered drapery.',
    expressionsAndPoses:
      'Three-quarter portrait studies and atmospheric fantasy scene silhouettes.',
    consistencyNotes:
      'Preserve high-contrast dusk lighting and cohesive saga visual continuity.',
  },
  {
    id: 'char-lumina',
    name: 'Lumina',
    universe: 'Project 01 & Project 03 · Lumina: The Forest That Forgot to Smile',
    role: 'Main Character (Age 8) & Crystal Rose Key Character',
    palette: ['#6F8567', '#5A3A28', '#F4EFE4'],
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    personality:
      'Warm, observant eight-year-old girl exploring woodland secrets and emotional storytelling worlds.',
    visualIdentity:
      'Long, flowing dark chocolate-brown wavy hair with a large sage-green ribbon tied at the back.',
    costumeAndAccessories:
      'Sage-green floral dress, cream lace socks, brown Mary Jane shoes, and large sage-green hair ribbon.',
    expressionsAndPoses:
      'Storybook woodland poses with Pip, gentle curiosity, and character reference turnarounds.',
    consistencyNotes:
      'Strictly preserve dark chocolate-brown wavy hair, sage-green floral dress, cream lace socks, brown Mary Jane shoes, and sage-green ribbon.',
  },
  {
    id: 'char-pip',
    name: 'Pip',
    universe: 'Project 03 · Lumina: The Forest That Forgot to Smile',
    role: 'Companion — Woodland Squirrel',
    palette: ['#D47A42', '#FAF5EA', '#7A4B2A'],
    plateVariant: 'pip',
    personality:
      'Expressive, devoted woodland companion beside Lumina throughout her forest journey.',
    visualIdentity:
      'Warm-orange squirrel with cream muzzle, chest and belly, large expressive brown eyes, and curled bushy tail.',
    costumeAndAccessories:
      'Thin dark cord necklace carrying a small brown acorn pendant.',
    expressionsAndPoses:
      'Curled tail perches, alert woodland expressions, and companion scenes alongside Lumina.',
    consistencyNotes:
      'Always keep warm-orange coat, cream muzzle/chest/belly, large brown eyes, bushy tail, thin dark cord necklace, and small brown acorn pendant.',
  },
  {
    id: 'char-flora',
    name: 'Flora',
    universe: 'Project 04 · Flora: Whispers in the Wind',
    role: 'Character Illustration & Short-Video Protagonist',
    palette: ['#2B2421', '#F7F4EC', '#6F8A75'],
    plateVariant: 'flora',
    personality:
      'Graceful original character expressed through atmospheric illustrations and still-to-motion storytelling.',
    visualIdentity:
      'Dark brown-black hair styled in a long braid accented with a small flower hair accessory.',
    costumeAndAccessories:
      'Ivory/off-white dress paired with her small flower hair accessory.',
    expressionsAndPoses:
      'Expressive portraits, wind-swept poses, visual references, and short-video motion moments.',
    consistencyNotes:
      'Maintain dark brown-black hair, long braid, small flower hair accessory, and ivory/off-white dress across illustrations and video.',
  },
  {
    id: 'char-dottie-pencil',
    name: 'Dottie Pencil & The Crayons',
    universe: 'Project 05 · The Little Pencil Who Found His Place',
    role: 'Fixed Main Character & Crayon Supporting Cast',
    palette: ['#F4C768', '#D96B8A', '#4A86B8'],
    plateVariant: 'dottie',
    personality:
      'Playful, expressive stationery characters bringing heart and humor to an original children’s story.',
    visualIdentity:
      'Dottie Pencil (fixed main character name) alongside crayon companions Berry Pink, Bun Black, Bloo Blue, and Sunny Yellow.',
    costumeAndAccessories:
      'Expressive pencil silhouette paired with color-coded crayon characters following cute first-name + colour naming.',
    expressionsAndPoses:
      'Expressive stationery character poses, interactions, and illustrated storybook scenes.',
    consistencyNotes:
      'Always use the fixed name Dottie Pencil and keep established crayon names: Berry Pink, Bun Black, Bloo Blue, Sunny Yellow.',
  },
  {
    id: 'char-alora',
    name: 'Alora',
    universe: 'Project 06 · Alora: The Little Mermaid',
    role: 'Protagonist — Children’s Fantasy Story, Illustration & Animation',
    palette: ['#5A9E96', '#F2C6BD', '#11241C'],
    plateVariant: 'alora',
    personality:
      'Magical young mermaid explorer navigating an imaginative underwater fantasy world.',
    visualIdentity:
      'Enchanting children’s mermaid character rendered across illustrated storybook pages and animation clips.',
    costumeAndAccessories:
      'Oceanic mermaid tail, delicate aquatic accents, and sunlit reef color palette.',
    expressionsAndPoses:
      'Underwater swimming studies, storybook scene spreads, and animated motion clips.',
    consistencyNotes:
      'Unify character artwork, underwater environment designs, storybook spreads, and animation.',
  },
  {
    id: 'char-aura',
    name: 'Aura',
    universe: "Project 07 · Aura's Magical Journey in Starberry Skies",
    role: 'Protagonist — Starberry Skies Universe (Teaser)',
    palette: ['#E9C5C7', '#7F8FA6', '#FAF8F4'],
    plateVariant: 'aura',
    personality:
      'Joyful dreamer inspiring wonder, creativity, and heartwarming adventure across Starberry Skies.',
    visualIdentity:
      'Whimsical pastel watercolor character surrounded by candy cottages, floating clouds, and magical friends.',
    costumeAndAccessories:
      'Dreamy storybook fantasy attire harmonized with the colorful Starberry Skies world.',
    expressionsAndPoses:
      'Sky-gazing wonder poses, teaser scenes, and joyful fantasy storytelling moments.',
    consistencyNotes:
      'Preserve whimsical candy-inspired environment harmony and teaser storybook warmth.',
  },
];

export const CHILDRENS_STORYBOOKS: StorybookItem[] = [
  {
    id: 'book-lumina-forest',
    index: '01',
    title: 'Lumina: The Forest That Forgot to Smile',
    seriesOrFocus: "Project 03 · Children's Illustrated Storybook",
    statusNote: 'Character Design · Storybook Illustration · Woodland Worldbuilding',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    summary:
      'A children’s storytelling project built around eight-year-old Lumina and her squirrel companion Pip, combining character-led storytelling with imaginative woodland scenes.',
    characters: 'Lumina (sage-green floral dress, wavy chocolate-brown hair, sage ribbon, cream lace socks, brown Mary Janes) & Pip (warm-orange squirrel with acorn pendant)',
    aesthetic: 'Warm, engaging watercolor woodland picture-book aesthetic',
    productionShowcase: [
      'Character reference sheets for Lumina and Pip',
      'Forest environment illustrations & key story scenes',
      'Book cover design & selected interior pages',
    ],
    characterIds: ['char-lumina', 'char-pip'],
  },
  {
    id: 'book-little-pencil',
    index: '02',
    title: 'The Little Pencil Who Found His Place',
    seriesOrFocus: "Project 05 · Original Children's Story & Illustrated Book",
    statusNote: "Character Creation · Children's Storytelling · Illustration",
    plateVariant: 'dottie',
    summary:
      'An original children’s story exploring a playful stationery world where expressive characters—led by Dottie Pencil and the crayons—communicate a meaningful tale for young readers.',
    characters: 'Dottie Pencil (fixed main character) & Crayon Characters: Berry Pink, Bun Black, Bloo Blue, Sunny Yellow',
    aesthetic: 'Playful expressive character illustration crafted for children’s publishing',
    productionShowcase: [
      'Dottie Pencil & crayon character lineup',
      'Selected story scene illustrations & expressive poses',
      'Book cover & sample interior pages',
    ],
    characterIds: ['char-dottie-pencil'],
  },
  {
    id: 'book-alora-mermaid',
    index: '03',
    title: 'Alora: The Little Mermaid',
    seriesOrFocus: "Project 06 · Children's Fantasy Story | Illustration | Animation",
    statusNote: 'Fantasy Character Development · Underwater Worldbuilding · Storybook Production',
    plateVariant: 'alora',
    summary:
      'An original children’s fantasy project developed across storytelling, illustrations, animations, and storybook formats exploring a magical mermaid and her underwater world.',
    characters: 'Alora & Underwater World Companions',
    aesthetic: 'Luminous underwater fantasy storybook and animated illustration style',
    productionShowcase: [
      'Alora character artwork & underwater environment illustrations',
      'Selected story scenes & storybook pages',
      'Connected animated storytelling clips',
    ],
    characterIds: ['char-alora'],
  },
  {
    id: 'book-starberry-skies',
    index: '04',
    title: "Aura's Magical Journey in Starberry Skies",
    seriesOrFocus: "Project 07 · Original Children's Fantasy Universe | Teaser",
    statusNote: 'Teaser introduction · Future storybooks & animated stories coming soon',
    plateVariant: 'aura',
    summary:
      'A whimsical fantasy universe where candy cottages, floating clouds, magical friends, and heartwarming adventures come to life to inspire wonder and creativity.',
    characters: 'Aura & Magical Friends of Starberry Skies',
    aesthetic: 'Colorful candy-inspired fantasy landscapes & floating cloud storybook art',
    productionShowcase: [
      'Teaser visual presentation & Aura character artwork',
      'Candy cottages, floating clouds & fantasy environment visuals',
      'Planned original illustrated storybooks & animated stories',
    ],
    universeIds: ['aura-starberry-skies'],
    characterIds: ['char-aura'],
  },
  {
    id: 'book-crystal-rose',
    index: '05',
    title: 'The Crystal Rose Saga',
    seriesOrFocus: 'Project 01 · Original Fantasy Storytelling Universe',
    statusNote: 'Fantasy Worldbuilding · Character Development · Interconnected Saga',
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
    summary:
      'An interconnected fantasy universe exploring mermaids, magical kingdoms, family relationships, forgotten memories, ancient magic, mysteries, emotional conflicts and redemption.',
    characters: 'RoseBella, Vespera, and Lumina',
    aesthetic: 'Luminous PETALS watercolor-and-gouache fantasy storytelling style',
    productionShowcase: [
      'Fantasy universe and story-world development',
      'Character portraits & visual continuity across interconnected stories',
      'Magical kingdom environments & scene development',
    ],
    universeIds: ['crystal-rose-saga'],
    characterIds: ['char-rosebella', 'char-vespera', 'char-lumina'],
  },
  {
    id: 'book-moonlight-veils',
    index: '06',
    title: 'Moonlight Veils: The MoonMist Series',
    seriesOrFocus: 'Project 02 · Original Fantasy Universe',
    statusNote: 'Developed under PETALS Creative Studio · Atmospheric Worldbuilding',
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist',
    summary:
      'Explores imaginative fantasy storytelling through atmospheric visual environments, distinctive character concepts, and illustrated story worlds developed under PETALS Creative Studio.',
    characters: 'MoonMist Series Ensembles & Atmospheric Guides',
    aesthetic: 'Twilight sanctuary watercolor washes, silver moonlight & atmospheric fantasy color palette',
    productionShowcase: [
      'Fantasy world & atmospheric environment design',
      'Character visual development & story-inspired illustrations',
      'Series colour palette, mood exploration & visual consistency',
    ],
    universeIds: ['moonlight-veils-moonmist'],
  },
  {
    id: 'book-flora-whispers',
    index: '07',
    title: 'Flora: Whispers in the Wind',
    seriesOrFocus: 'Project 04 · Character Illustration & Short-Video Story',
    statusNote: 'Character Visual Development · AI Illustration · Still-to-Motion',
    plateVariant: 'flora',
    summary:
      'A character-focused story project exploring how an original protagonist can be expressed through distinctive botanical visual identity, expressive illustrations, and still-to-motion storytelling.',
    characters: 'Flora (dark brown-black hair in a long braid, small flower hair accessory, ivory/off-white dress)',
    aesthetic: 'Soft botanical watercolor & gentle wind-lit portrait storytelling',
    productionShowcase: [
      'Flora character portrait & visual identity consistency studies',
      'Expressive poses, botanical references & story compositions',
      'Short-video still-to-motion storytelling exploration',
    ],
    characterIds: ['char-flora'],
  },
];

export const ORIGINAL_PROJECT_FILTERS: ProjectFilterGroup[] = [
  'All Projects',
  'Fantasy Universes',
  "Children's Books & Stories",
  'Character & Video',
];

export const ORIGINAL_CREATIVE_PROJECTS: OriginalCreativeProject[] = [
  {
    id: 'project-01-crystal-rose',
    number: 'Project 01',
    title: 'The Crystal Rose Saga',
    category: 'Original Fantasy Storytelling Universe',
    filterGroup: 'Fantasy Universes',
    creativeFocus: 'Fantasy Worldbuilding | Character Development | Visual Storytelling',
    summary: [
      'The Crystal Rose Saga is an interconnected fantasy universe exploring mermaids, magical kingdoms, family relationships, forgotten memories, ancient magic, mysteries, emotional conflicts and redemption.',
      'The saga brings together imaginative settings and character-driven storytelling, creating opportunities for rich visual development and interconnected narratives.',
    ],
    characterSections: [
      {
        heading: 'Key Characters',
        details: ['RoseBella', 'Lumina', 'Vespera'],
      },
    ],
    creativeDevelopment: [
      'Fantasy universe and story-world development',
      'Character concepts and visual identity',
      'Magical kingdom and environment exploration',
      'Character-led visual storytelling',
      'Fantasy illustrations and scene development',
      'Visual continuity across interconnected stories',
    ],
    aiAssistedWorkflow: [
      'Develop story concepts and organize established story details.',
      'Establish the visual direction of the fantasy universe.',
      'Develop character references and visual identities.',
      'Explore magical environments and important story scenes.',
      'Generate and refine illustrations using AI-assisted workflows.',
      'Curate selected visuals into a cohesive saga presentation.',
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Google AI Studio', 'Adobe Photoshop', 'PETALS Watercolor-Gouache Style'],
    portfolioPresentation:
      'Showcase the project through a cinematic title visual, character portraits, fantasy environments and selected story illustrations.',
    creativeSkills:
      'Fantasy Visual Development, Character Development, Worldbuilding, Generative AI Illustration and Visual Storytelling.',
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
    relatedIllustrations: [
      { label: 'RoseBella — Crystal Rose Key Art', imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg', plateVariant: 'rosebella' },
      { label: 'Vespera — Twilight Study', plateVariant: 'vespera' },
    ],
  },
  {
    id: 'project-02-moonlight-veils',
    number: 'Project 02',
    title: 'Moonlight Veils: The MoonMist Series',
    category: 'Original Fantasy Universe',
    filterGroup: 'Fantasy Universes',
    creativeFocus: 'Fantasy Visual Development | Worldbuilding | Character Illustration',
    summary: [
      'Moonlight Veils belongs to the MoonMist Series, an original fantasy storytelling project developed under PETALS Creative Studio.',
      'The project explores imaginative fantasy storytelling through atmospheric visual environments, distinctive character concepts and illustrated story worlds.',
    ],
    creativeDevelopment: [
      'Fantasy world and concept development',
      'Character visual development',
      'Atmospheric environment design',
      'Story-inspired illustration',
      'Colour palette and mood exploration',
      'Visual consistency across a fantasy series',
    ],
    aiAssistedWorkflow: [
      'Establish the story universe and its creative direction.',
      'Develop visual references for characters and environments.',
      'Explore atmosphere, lighting, colour and composition.',
      'Generate fantasy illustrations using appropriate AI tools.',
      'Refine selected visuals to maintain the intended artistic identity.',
      'Organize the artwork into a cohesive visual presentation.',
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Google Veo', 'Google Flow', 'Adobe Photoshop'],
    portfolioPresentation:
      'Present Moonlight Veils through a cinematic hero artwork, fantasy environment gallery, character studies and selected visual-development explorations.',
    creativeSkills:
      'Fantasy Concept Development, Visual Worldbuilding, Character Illustration, AI-Assisted Visual Production and Art Direction.',
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist',
    relatedIllustrations: [
      { label: 'MoonMist Twilight Sanctuary', imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg', plateVariant: 'moonmist' },
      { label: 'Atmospheric Sanctuary Study', imageUrl: '/src/assets/images/cinema_ai_film_still_1797057874847.jpg', plateVariant: 'cinema' },
    ],
  },
  {
    id: 'project-03-lumina-forest',
    number: 'Project 03',
    title: 'Lumina: The Forest That Forgot to Smile',
    category: "Children's Illustrated Storybook",
    filterGroup: "Children's Books & Stories",
    creativeFocus: 'Character Design | Storybook Illustration | Woodland Worldbuilding',
    summary: [
      "The Forest That Forgot to Smile is a children's storytelling project built around Lumina and her woodland world.",
      'The project combines character-led storytelling with imaginative forest environments and illustrated scenes designed to create a warm, engaging storybook experience.',
    ],
    characterSections: [
      {
        heading: 'Main Character: Lumina (Eight-Year-Old Girl)',
        description: 'Her established visual identity includes:',
        details: [
          'Long, flowing dark chocolate-brown wavy hair',
          'Sage-green floral dress',
          'Cream lace socks',
          'Brown Mary Jane shoes',
          'Large sage-green ribbon tied at the back of her hair',
        ],
      },
      {
        heading: 'Companion: Pip (Warm-Orange Squirrel)',
        description: 'Pip is a warm-orange squirrel with:',
        details: [
          'Cream muzzle, chest and belly',
          'Large expressive brown eyes',
          'Curled, bushy tail',
          'Thin dark cord necklace',
          'Small brown acorn pendant',
        ],
      },
    ],
    creativeDevelopment: [
      "Children's story development",
      'Character design and reference creation',
      'Character consistency across illustrations',
      'Woodland environment development',
      'Story scene planning',
      'Illustrated storybook production',
    ],
    aiAssistedWorkflow: [
      'Develop the story and identify its key scenes.',
      'Establish approved character references for Lumina and Pip.',
      'Define the woodland environment and artistic direction.',
      'Create visual compositions for important story moments.',
      'Generate and refine illustrations using AI-assisted tools.',
      'Arrange the selected artwork into a cohesive storybook sequence.',
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Nano Banana', 'Adobe Photoshop', 'Canva'],
    portfolioPresentation:
      'Include character reference sheets, forest environment illustrations, story scenes, book cover design and selected interior pages.',
    creativeSkills:
      "Children's Visual Storytelling, Character Design, Character Consistency, Storybook Illustration and AI-Assisted Creative Production.",
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
    relatedIllustrations: [
      { label: 'Lumina in the Woodland World', imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg', plateVariant: 'lumina' },
      { label: 'Pip — Squirrel Companion Study', plateVariant: 'pip' },
    ],
  },
  {
    id: 'project-04-flora-whispers',
    number: 'Project 04',
    title: 'Flora: Whispers in the Wind',
    category: 'Character Illustration & Short-Video Project',
    filterGroup: 'Character & Video',
    creativeFocus: 'Character Visual Development | AI Illustration | Short-Form Video',
    summary: [
      'Flora: Whispers in the Wind is a character-focused creative project developed through Generative AI illustrations and a short video.',
      'The project explores how an original character can be expressed through distinctive visual identity, expressive illustrations and motion-based storytelling.',
    ],
    characterSections: [
      {
        heading: "Flora's Established Visual Identity",
        details: [
          'Dark brown-black hair',
          'Long braid',
          'Small flower hair accessory',
          'Ivory/off-white dress',
        ],
      },
    ],
    creativeDevelopment: [
      'Character appearance and visual identity',
      'Character illustration',
      'Costume and appearance consistency',
      'Visual exploration and composition',
      'Short-video creative production',
      'Still-to-motion storytelling',
    ],
    aiAssistedWorkflow: [
      "Establish Flora's character identity and visual references.",
      'Explore character poses, expressions and compositions.',
      'Generate character illustrations using appropriate AI tools.',
      'Plan visual moments for the short video.',
      'Explore AI-assisted video generation.',
      'Review the final visuals for character consistency and presentation quality.',
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Kling AI', 'Runway', 'Google Veo', 'Adobe Photoshop'],
    portfolioPresentation:
      "Show Flora's character portrait, selected illustrations, visual references and the short video together.",
    creativeSkills:
      'Character Visual Development, Generative AI Illustration, Visual Consistency, AI Video Exploration and Creative Production.',
    liveUrl: 'https://www.instagram.com/petals.illustrations/',
    liveLabel: 'Explore Project',
    plateVariant: 'flora',
    relatedIllustrations: [
      { label: 'Flora — Botanical Portrait Plate', plateVariant: 'flora' },
      { label: 'Botanical Watercolor Reference', imageUrl: '/src/assets/images/petals_botanical_watercolor_1797059165370.jpg', plateVariant: 'botanical' },
    ],
  },
  {
    id: 'project-05-little-pencil',
    number: 'Project 05',
    title: 'The Little Pencil Who Found His Place',
    category: "Original Children's Story & Illustrated Book",
    filterGroup: "Children's Books & Stories",
    creativeFocus: "Character Creation | Children's Storytelling | Illustration",
    summary: [
      "The Little Pencil Who Found His Place is an original children's story developed through storytelling, character illustrations and book creation.",
      'The project explores a playful character-based world, using expressive stationery characters and illustrated scenes to communicate a meaningful story for young readers.',
    ],
    characterSections: [
      {
        heading: 'Main Character',
        details: ['Dottie Pencil (fixed name of the main pencil character)'],
      },
      {
        heading: 'Crayon Characters',
        description: 'Distinctive naming style: a cute first name followed by the colour name.',
        details: ['Berry Pink', 'Bun Black', 'Bloo Blue', 'Sunny Yellow'],
      },
    ],
    creativeDevelopment: [
      "Original children's story development",
      'Character naming and personality exploration',
      'Character illustration and visual references',
      'Expressive character poses',
      'Story scene illustration',
      'Illustrated book development',
    ],
    aiAssistedWorkflow: [
      'Develop the story concept and narrative sequence.',
      'Establish the main character and supporting cast.',
      'Create visual references for Dottie Pencil and the crayons.',
      'Explore character expressions, interactions and story scenes.',
      'Generate and refine illustrations using AI-assisted workflows.',
      "Arrange the illustrations into a cohesive children's book.",
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Canva', 'Adobe Photoshop', 'Adobe Illustrator'],
    portfolioPresentation:
      'Showcase Dottie Pencil, the crayon character lineup, selected story illustrations, book cover and sample interior pages.',
    creativeSkills:
      "Children's Storytelling, Character Design, Character Development, Illustration Direction and Illustrated Publishing.",
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    plateVariant: 'dottie',
    relatedIllustrations: [
      { label: 'Dottie Pencil & The Crayons Lineup', plateVariant: 'dottie' },
      { label: 'Storybook Spread Layout Study', plateVariant: 'storybook_spread' },
    ],
  },
  {
    id: 'project-06-alora-mermaid',
    number: 'Project 06',
    title: 'Alora: The Little Mermaid',
    category: "Children's Fantasy Story | Illustration | Animation",
    filterGroup: 'Character & Video',
    creativeFocus: 'Fantasy Character Development | Underwater Worldbuilding | Storybook Production',
    summary: [
      "Alora: The Little Mermaid is an original children's fantasy project developed across storytelling, illustrations, animations and storybook formats.",
      'The project explores a magical mermaid character and an imaginative underwater world through visual storytelling.',
    ],
    creativeDevelopment: [
      'Mermaid character development',
      'Fantasy story exploration',
      'Underwater environment concepts',
      'Character illustrations',
      'Storybook visual development',
      'Animated storytelling',
    ],
    aiAssistedWorkflow: [
      'Develop the story concept and character identity.',
      'Establish the visual direction of the underwater world.',
      'Explore character designs and environment references.',
      'Plan illustrations around the story sequence.',
      'Develop AI-assisted visual and motion content using the tools actually used.',
      'Present the illustrations, book and animation as connected creative outputs.',
    ],
    aiToolsAndTech: ['Google Gemini', 'Imagen', 'Google Veo', 'Kling AI', 'After Effects', 'Canva'],
    portfolioPresentation:
      "Include Alora's character artwork, underwater environment illustrations, selected story scenes, book pages and available animation clips.",
    creativeSkills:
      "Fantasy Character Development, Environment Design, Children's Visual Storytelling, AI Illustration and Animation Exploration.",
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    plateVariant: 'alora',
    relatedIllustrations: [
      { label: 'Alora — The Little Mermaid Study', plateVariant: 'alora' },
      { label: 'Underwater World Mood Reference', imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg', plateVariant: 'rosebella' },
    ],
  },
  {
    id: 'project-07-starberry-skies',
    number: 'Project 07',
    title: "Aura's Magical Journey in Starberry Skies",
    category: "Original Children's Fantasy Universe | Teaser",
    filterGroup: 'Fantasy Universes',
    creativeFocus: 'Whimsical Worldbuilding | Fantasy Illustration | Animated Storytelling',
    summary: [
      "Welcome to Aura's Magical Journey in Starberry Skies—a whimsical fantasy world where candy cottages, floating clouds, magical friends and heartwarming adventures come to life.",
      'This teaser offers the very first glimpse into a story universe created to inspire wonder, imagination and joy for children and dreamers of all ages.',
    ],
    creativeVision:
      'To create a colourful, imaginative fantasy universe filled with charming characters, magical environments and stories that encourage wonder and creativity.',
    creativeDevelopment: [
      'Whimsical fantasy worldbuilding',
      'Character and story development',
      'Candy-inspired fantasy environments',
      'Floating cloud and magical landscape concepts',
      'Fantasy illustration',
      'Teaser and animated storytelling exploration',
    ],
    aiAssistedWorkflow: [
      'Establish the creative identity of Starberry Skies.',
      'Develop the visual direction of its magical environments.',
      'Explore Aura and the supporting magical characters.',
      'Create visual scenes that introduce the fantasy universe.',
      'Develop and refine teaser visuals and motion using the tools actually used.',
      'Present the teaser as the introduction to a developing story universe.',
    ],
    aiToolsAndTech: ['Google Gemini', 'Google Flow', 'Google Veo', 'Imagen', 'Lyria', 'After Effects', 'Adobe Premiere Pro'],
    plannedOutputs: [
      'Original illustrated storybooks',
      'Enchanting fantasy illustrations',
      'Magical animated stories',
      'New characters and magical worlds',
      'Further adventures and storytelling experiences',
    ],
    portfolioPresentation:
      "Showcase the teaser, Aura's character artwork, candy cottages, floating clouds and selected fantasy environment visuals.",
    creativeSkills:
      "Whimsical Visual Development, Fantasy Worldbuilding, Children's Creative Storytelling, Generative AI Illustration and Teaser Production.",
    projectStatus: 'Teaser introduction. Future storybooks and animated stories are coming soon.',
    liveUrl: 'https://petalscreativestudio.com/',
    liveLabel: 'Explore Project',
    plateVariant: 'aura',
    relatedIllustrations: [
      { label: 'Aura — Starberry Skies Concept Plate', plateVariant: 'aura' },
      { label: 'Whimsical Storybook Framing', plateVariant: 'storybook_spread' },
    ],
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
    title: 'Moonlight Veils: The MoonMist Series — Atmosphere & Lighting Study',
    disciplineFocus: 'Project 02 · Fantasy Visual Development & Camera Exploration',
    aspectLabel: '2.39:1 Anamorphic Slate',
    placeholderStatus: 'Playable Video Placeholder — Motion Concept Slate Ready',
    concept:
      'Exploring atmospheric pacing, moonlight mist transitions, colour palette depth, and acoustic score synchronization for Moonlight Veils.',
    pipeline: ['Imagen Keyframes', 'Google Veo / Flow Motion Pass', 'Lyria Soundscape Sketch', 'DaVinci Resolve Grade'],
    cameraAndLightingNotes: [
      'Slow 24fps forward push-in across MoonMist twilight sanctuaries.',
      'Silver moonlight balanced with warm lantern contrast.',
    ],
    imageUrl: '/src/assets/images/petals_moonmist_artwork_1797057872306.jpg',
    plateVariant: 'moonmist',
  },
  {
    id: 'vid-character-animation',
    category: 'Character Animation',
    title: 'Flora: Whispers in the Wind — Short-Video Motion Study',
    disciplineFocus: 'Project 04 · Character Visual Development & Still-to-Motion Storytelling',
    aspectLabel: '4:5 Portrait Motion Slate',
    placeholderStatus: 'Playable Video Placeholder — Short-Video Concept',
    concept:
      "Translating Flora's established visual identity—dark brown-black long braid, small flower hair accessory, and ivory dress—into delicate still-to-motion storytelling.",
    pipeline: ['Flora Visual Reference', 'Kling / Runway Image-to-Video', 'Character Consistency Review', 'Compositing'],
    cameraAndLightingNotes: [
      'Maintain costume and hair-braid consistency across gentle wind-motion frames.',
      'Soft natural breeze pacing across botanical meadow lighting.',
    ],
    plateVariant: 'flora',
  },
  {
    id: 'vid-fantasy-film',
    category: 'Fantasy Film Development',
    title: 'The Crystal Rose Saga — Story Trailer & Scene Concepts',
    disciplineFocus: 'Project 01 · Fantasy Worldbuilding & Character-Led Storytelling',
    aspectLabel: '16:9 Trailer Concept Slate',
    placeholderStatus: 'Playable Video Placeholder — Storyboard & Trailer Concept',
    concept:
      'Developing multi-shot fantasy concepts for The Crystal Rose Saga—featuring RoseBella, Lumina, and Vespera across luminous underwater kingdoms and ancient magic.',
    pipeline: ['Saga Story Details', 'Character & Kingdom Look-Dev', 'Luma / Google Veo Transitions', 'Lyria Ambient Score'],
    cameraAndLightingNotes: [
      'Underwater caustic light ripples across RoseBella’s coral sanctuary.',
      'Visual continuity linking character portraits to magical kingdom vistas.',
    ],
    imageUrl: '/src/assets/images/rosebella_crystal_saga_1797059163369.jpg',
    plateVariant: 'rosebella',
  },
  {
    id: 'vid-storybook-animation',
    category: 'Storybook Animation',
    title: 'Alora: The Little Mermaid & Lumina — Storybook Motion',
    disciplineFocus: 'Projects 03 & 06 · Children’s Fantasy & Woodland Storybook Animation',
    aspectLabel: '16:9 Storybook Motion Slate',
    placeholderStatus: 'Playable Video Placeholder — Storybook Animation Study',
    concept:
      'Bringing Alora’s underwater mermaid story and Lumina & Pip’s woodland world to gentle life while preserving hand-painted watercolor texture.',
    pipeline: ['Approved Character References', 'Underwater & Woodland Plates', 'Subtle Motion & Parallax', 'Gentle Narration'],
    cameraAndLightingNotes: [
      'Preserve Lumina and Pip visual consistency during woodland camera pans.',
      'Soft luminous reef motion tailored for Alora: The Little Mermaid.',
    ],
    imageUrl: '/src/assets/images/lumina_storybook_forest_1797059163585.jpg',
    plateVariant: 'lumina',
  },
  {
    id: 'vid-ai-production',
    category: 'AI Video Production',
    title: "Aura's Magical Journey in Starberry Skies — Universe Teaser",
    disciplineFocus: 'Project 07 · Teaser & Animated Storytelling Exploration',
    aspectLabel: '16:9 Teaser Production Reel',
    placeholderStatus: 'Playable Video Placeholder — Teaser Introduction',
    concept:
      'Combining candy cottages, floating clouds, Aura’s whimsical world, and audio-visual pacing into a joyful teaser introducing Starberry Skies.',
    pipeline: ['Starberry Skies Concept', 'Google Flow & Veo Trials', 'After Effects Title Cards', 'Premiere & Audition Mix'],
    cameraAndLightingNotes: [
      'Bright dreamy pastel sky pans across candy cottages and floating clouds.',
      'Playful teaser pacing inviting future storybooks and animated stories.',
    ],
    plateVariant: 'aura',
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
        'Gemini',
        'Creative Concept Prototyping',
        'Rapid Prototyping',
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
];

export interface AchievementRecognition {
  id: string;
  index: string;
  badge: string;
  title: string;
  organization: string;
  programType?: string;
  duration?: string;
  descriptions: string[];
  areasHeading: string;
  areas: string[];
  relevanceHeading?: string;
  relevanceItems?: string[];
  keyTakeaway?: string;
  recognition: string;
}

export const ACHIEVEMENTS_AND_RECOGNITION: AchievementRecognition[] = [
  {
    id: 'google-startups-prompt-to-prototype',
    index: '01',
    badge: 'Startup Program · Official Certificate',
    title: 'Google Startup School: Prompt to Prototype',
    organization: 'Google for Startups × Scaler Startup School',
    programType: '6-Day Intensive Program',
    descriptions: [
      'Successfully completed the six-day Google for Startups × Scaler Startup School: Prompt to Prototype program and earned the official certificate.',
      'An intensive learning journey covering AI-powered prompt engineering, deep research, Retrieval-Augmented Generation (RAG), AI creative workflows, rapid prototyping, developer tools, and AI orchestration.',
      'Strengthened my ability to transform creative and product ideas into working AI-powered prototypes by combining structured prompting, design thinking, visual exploration, experimentation, and AI-assisted development workflows.',
    ],
    areasHeading: 'Key Learning Areas',
    areas: [
      'Prompt Engineering & PTCF Framework',
      'Deep Research & Retrieval-Augmented Generation (RAG)',
      'AI Creative Studio & Design Workflows',
      'AI Prototyping & Model Exploration',
      'Visual-to-Code Development',
      'AI Orchestration & Deployment',
    ],
    relevanceHeading: 'Professional Relevance',
    relevanceItems: [
      'Translating creative concepts into structured AI-powered prototypes.',
      'Integrating Generative AI into visual development and creative workflows.',
      'Connecting design thinking with AI-assisted development.',
      'Exploring rapid prototyping and end-to-end creative technology workflows.',
    ],
    keyTakeaway:
      'Strengthened my ability to move from idea to prototype by combining AI, research, creativity, design thinking, and product development.',
    recognition: 'Successfully Completed · Official Certificate Earned',
  },
  {
    id: 'infosys-springboard-pragati-cohort-4',
    index: '02',
    badge: 'Apprenticeship · Cohort 4',
    title: 'Infosys Springboard Pragati: Path to Future Cohort 4',
    organization: 'Infosys Springboard',
    programType: 'Apprenticeship',
    duration: 'February 2025 – June 2025 (5 months)',
    descriptions: [
      'Participated in the Infosys Springboard Pragati: Path to Future Cohort 4 apprenticeship program, focused on strengthening foundational technology knowledge and developing future-ready digital skills.',
      'This learning journey supported my continued development in computer science, artificial intelligence, programming, and emerging technologies.',
    ],
    areasHeading: 'Key Focus Areas',
    areas: [
      'Technology and digital skills development',
      'Programming and computer science foundations',
      'Artificial Intelligence and emerging technologies',
      'Continuous learning and professional development',
    ],
    recognition: 'Infosys Springboard · Apprenticeship',
  },
];

export interface EditorialProjectSectionBlock {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  galleryImages?: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface EditorialVisualGalleryGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    src?: string;
    alt: string;
    caption: string;
    tag: string;
    stylingNotes?: string;
    palette?: string[];
  }[];
}

export interface EditorialProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  taglineLines: string[];
  category: string;
  shortDescription: string;
  skillsTags: string[];
  coverImageUrl: string;
  coverAlt: string;
  museFeature: {
    name: string;
    role: string;
    imageUrl: string;
    imageAlt: string;
    description: string;
    traits: string[];
  };
  metadata: {
    projectType: string;
    portfolioCategory: string;
    industry: string;
    closingStatement: string;
    featuredModel?: string;
    editorialFeature?: string;
  };
  creativeDirectionPillars?: string[];
  sections: EditorialProjectSectionBlock[];
  visualGalleries?: EditorialVisualGalleryGroup[];
  deliverables: { title: string; detail: string }[];
  capabilitiesAndTools: string[];
  projectOutcome?: string[];
}

export const BRAND_EDITORIAL_PROJECTS: EditorialProjectItem[] = [
  {
    id: 'bella-cult',
    index: '01',
    title: 'BELLA CULT',
    subtitle: 'Fashion Magazine & Editorial Studio',
    taglineLines: ['Fashion · Beauty · Culture', 'Beauty Beyond Trends'],
    category: 'Fashion Magazine & Editorial Design',
    shortDescription:
      'A self-initiated fashion publishing concept combining luxury brand identity, editorial design, AI-powered fashion photography, creative direction and digital storytelling.',
    skillsTags: [
      'Brand Identity',
      'Creative Direction',
      'Editorial Design',
      'AI Visual Production',
      'Fashion Photography',
      'Digital Publishing',
    ],
    coverImageUrl: '/src/assets/images/bella_cult_1.png',
    coverAlt: 'BELLA CULT Issue 02 Spring 2027 luxury fashion magazine cover featuring Erica Rose',
    museFeature: {
      name: 'ERICA ROSE',
      role: 'Signature Virtual Fashion Muse',
      imageUrl: '/src/assets/images/bella_cult_2.png',
      imageAlt: 'Erica Rose editorial beauty and couture portrait in classical European interior',
      description:
        'A recurring AI-generated editorial model developed as the signature face of BELLA CULT. Her consistent facial identity, green eyes and signature chestnut-brown hair establish a recognizable visual identity across magazine covers, fashion editorials and beauty campaigns.',
      traits: [
        'Consistent Facial Identity Across Editorial Campaigns',
        'Green Eyes & Signature Chestnut-Brown Hair',
        'Recurring Cover Star & European Couture Muse',
        'Unified Look Across Beauty, Editorial & Digital Formats',
      ],
    },
    metadata: {
      projectType: 'Self-Initiated Portfolio Concept',
      portfolioCategory: 'Brand & Digital Design',
      industry: 'Fashion · Beauty · Media · Publishing',
      closingStatement: 'BELLA CULT — Beauty Beyond Trends.',
    },
    sections: [
      {
        id: 'overview',
        heading: 'Project Overview',
        paragraphs: [
          'BELLA CULT is a self-initiated fashion magazine and editorial studio concept built around luxury visual storytelling, contemporary fashion, beauty and creative culture.',
          'The project explores the creation of a premium fashion publication inspired by European editorial aesthetics, combining brand identity, magazine design, fashion art direction and AI-assisted visual production.',
          'As a complete creative direction project, it brings together magazine cover design, editorial layouts, fashion photography, model development, campaign visuals and digital publishing concepts.',
        ],
      },
      {
        id: 'brand-identity',
        heading: 'Brand Identity & Positioning',
        paragraphs: [
          'Designed from the ground up with an enduring high-fashion masthead, editorial serif typography, warm alabaster-to-espresso contrast, and a refined visual system built around the brand ethos: "Beauty Beyond Trends."',
          'Positioned as an independent European-inspired luxury publication where classic sculptural elegance meets modern editorial minimalism.',
        ],
        bullets: [
          { label: 'Masthead & Logotype', text: 'Bespoke high-contrast serif wordmark paired with clean tracked category headers.' },
          { label: 'Editorial Palette', text: 'Warm ivory alabaster, espresso ink, sunlit blush, and muted rose accents.' },
          { label: 'Cultural Ethos', text: 'Fashion · Beauty · Culture united under timeless editorial curation.' },
        ],
      },
      {
        id: 'creative-vision',
        heading: 'Creative Vision & Art Direction',
        paragraphs: [
          'Directed to bridge classical European fine-art sensibility with contemporary luxury fashion media—balancing sculptural poise, tactile fabric drapery, natural architectural daylight, and restrained editorial composition.',
          'Every frame, colour harmony, and typographic lockup follows curated moodboards and art-direction benchmarks crafted for aspirational seasonal issues.',
        ],
      },
      {
        id: 'magazine-covers',
        heading: 'Magazine Cover Designs',
        paragraphs: [
          'Issue 02 (Spring 2027) demonstrates front-cover hierarchy: commanding masthead placement, balanced cover lines ("Erica Rose — The Evolving Icon", "The Spring Edit", "Modern Romance — Fashion for a New Era"), and clean central sculptural framing.',
        ],
        galleryImages: [
          {
            src: '/src/assets/images/bella_cult_1.png',
            alt: 'BELLA CULT Issue 02 Spring 2027 Magazine Cover',
            caption: 'Issue 02 · Spring 2027 — "Modern Romance" Cover Concept',
          },
          {
            src: '/src/assets/images/bella_cult_2.png',
            alt: 'Erica Rose Couture Beauty Editorial Feature Portrait',
            caption: 'Signature Beauty & Couture Editorial Portrait — Erica Rose',
          },
        ],
      },
      {
        id: 'editorial-layout',
        heading: 'Editorial Layout & Magazine Design',
        paragraphs: [
          'Structured multi-page editorial spreads combining generous negative space, crisp typographic rhythm, pull-quotes, seasonal collection previews, and full-bleed fashion feature pages.',
        ],
        bullets: [
          { text: 'Front cover & seasonal issue architecture (Issue 02 · Spring 2027).' },
          { text: 'Feature essay spreads balancing portrait photography and refined serif column grids.' },
          { text: 'Promotional brand pages and curated collection callouts.' },
        ],
      },
      {
        id: 'fashion-photography',
        heading: 'Fashion Photography & AI Visual Production',
        paragraphs: [
          'Developed an AI-assisted fashion photography and look-development workflow capable of producing cohesive haute-couture garments, luminous skin and fabric textures, classical Parisian interior lighting, and editorial beauty portraits.',
        ],
        bullets: [
          { text: 'Controlled prompt engineering for couture lace, flowing silk drapery, and architectural daylight.' },
          { text: 'Consistent character seeding and visual post-production grading across varied editorial scenes.' },
        ],
      },
      {
        id: 'editorial-storytelling',
        heading: 'Editorial Storytelling',
        paragraphs: [
          'Each issue frames fashion beyond fleeting micro-trends—curating themes like "Modern Romance" and "Effortless Chic for a New Season" so styling, photography, and copy speak with one unified editorial voice.',
        ],
      },
      {
        id: 'social-campaigns',
        heading: 'Social Media & Campaign Designs',
        paragraphs: [
          'Extended the print aesthetic into cohesive digital announcement cards, vertical Instagram cover reveals, beauty campaign teasers, and editorial quote layouts tailored for modern social audiences.',
        ],
      },
      {
        id: 'digital-experience',
        heading: 'Digital Magazine Experience',
        paragraphs: [
          'Explored interactive digital publishing formats including responsive issue previews, flipbook-style editorial spreads, and web-native interactive lookbooks designed to translate print luxury effortlessly to screen.',
        ],
      },
    ],
    deliverables: [
      {
        title: 'Brand Identity & Visual Design',
        detail: 'Magazine branding, masthead, typography, colour palette and visual language.',
      },
      {
        title: 'Editorial & Magazine Design',
        detail: 'Fashion covers, feature layouts, editorial spreads and promotional pages.',
      },
      {
        title: 'Fashion Art Direction',
        detail: 'Creative concepts, styling, moodboards, model direction and luxury visual aesthetics.',
      },
      {
        title: 'AI-Assisted Visual Production',
        detail: 'Consistent virtual model development, fashion editorials, beauty portraits and campaign photography.',
      },
      {
        title: 'Digital & Social Media Campaigns',
        detail: 'Magazine promotions, Instagram creatives, editorial announcements and campaign visuals.',
      },
      {
        title: 'Digital Publishing Concepts',
        detail: 'Interactive magazine prototypes, digital flipbooks and responsive magazine experiences.',
      },
    ],
    capabilitiesAndTools: [
      'Brand Identity',
      'Creative Direction',
      'Fashion Art Direction',
      'Editorial Design',
      'Magazine Publishing',
      'AI Image Generation',
      'Virtual Model Development',
      'Fashion Photography',
      'Digital Campaign Design',
      'Visual Storytelling',
    ],
  },
  {
    id: 'virtual-muse',
    index: '04',
    title: 'VIRTUAL MUSE',
    subtitle: 'AI Fashion Model Development & Digital Portfolio',
    taglineLines: [
      'One Model. One Identity. Endless Editorials.',
      'Photorealistic · Premium · Elegant · Editorial · Luxury · Contemporary',
    ],
    category: 'AI Creative Direction · Virtual Model Development · Fashion Photography · Digital Portfolio',
    shortDescription:
      'An AI-powered virtual model development project creating a consistent digital fashion identity for Erica Rose, featuring luxury fashion editorials, couture photography, beauty campaigns and commercial visual storytelling.',
    skillsTags: [
      'Virtual Model Identity',
      'Character Consistency',
      'AI Fashion Photography',
      'Couture & Beauty',
      'Editorial Direction',
      'Digital Portfolio',
    ],
    coverImageUrl: '/src/assets/images/virtual_muse_about.webp',
    coverAlt: 'Erica Rose virtual fashion model portrait in tailored tweed couture jacket and pearl earrings',
    museFeature: {
      name: 'ERICA ROSE',
      role: 'Featured Virtual Model — Consistent Digital Identity',
      imageUrl: '/src/assets/images/bella_cult_2.png',
      imageAlt: 'Erica Rose couture beauty close-up portrait highlighting consistent facial identity, green eyes, and chestnut hair',
      description:
        'Erica Rose is an original AI-generated fashion model with a distinctive editorial identity, recognizable facial features, expressive green eyes and signature chestnut-brown hair. Her identity remains consistent across different fashion concepts, outfits, poses, photoshoots and campaign environments.',
      traits: [
        'Recognizable Facial Structure & Proportions',
        'Expressive Green Eyes & Chestnut-Brown Hair',
        'Signature Virtual Muse for BELLA CULT Issue 02',
        'Consistent Identity Across Couture, Western & Beauty Shoots',
      ],
    },
    metadata: {
      projectType: 'Self-Initiated Creative Concept',
      portfolioCategory: 'AI Creative Direction & Digital Design',
      industry: 'Fashion · Luxury · Beauty · Editorial Media',
      featuredModel: 'Erica Rose',
      editorialFeature: 'BELLA CULT — Issue 02, Spring 2027',
      closingStatement: 'One Model. One Identity. Endless Editorials.',
    },
    creativeDirectionPillars: [
      'Photorealistic',
      'Premium',
      'Elegant',
      'Editorial',
      'Luxury',
      'Contemporary',
    ],
    sections: [
      {
        id: 'vm-overview',
        heading: '01. Project Overview',
        paragraphs: [
          'VIRTUAL MUSE is an AI-powered creative project focused on developing an original virtual fashion model, Erica Rose, and building her into a complete digital modeling portfolio.',
          'The project explores how Generative AI can transform an original virtual character into a versatile fashion identity through consistent facial features, luxury fashion photography, couture editorials, beauty campaigns and commercial visual storytelling.',
        ],
      },
      {
        id: 'vm-identity',
        heading: '02. Introducing Erica Rose — Virtual Model Identity',
        paragraphs: [
          'Erica Rose was conceived with an unmistakably timeless European editorial silhouette—defined by expressive green eyes, natural skin radiance, wavy chestnut-brown hair, and poised camera presence.',
          'Rather than generating disconnected one-off portraits, her identity functions as a cohesive digital talent portfolio ready for recurring campaigns, magazine covers, and seasonal fashion editorials.',
        ],
      },
      {
        id: 'vm-consistency',
        heading: '03. AI Model Development & Character Consistency',
        paragraphs: [
          'Maintained visual continuity across varied focal lengths, lighting scenarios, hair styling (wet editorial slick-back vs. wind-swept waves), and wardrobe shifts while preserving Erica Rose’s exact facial geometry and gaze.',
        ],
        bullets: [
          { label: 'Identity Anchor', text: 'Consistent facial structure, nose bridge, lip proportion, and green eye hue.' },
          { label: 'Cross-Scene Continuity', text: 'Cohesive Parisian interior daylight and diffused silk studio lighting.' },
        ],
      },
      {
        id: 'vm-fashion-photo',
        heading: '04. Professional Fashion Photography',
        paragraphs: [
          'Directed photorealistic editorial compositions emphasizing natural shallow depth of field, authentic fabric weave and embroidery detail, and refined color grading reminiscent of European fashion houses.',
        ],
      },
      {
        id: 'vm-couture',
        heading: '05. Couture & Luxury Fashion',
        paragraphs: [
          'Showcases haute-couture styling including pleated ivory silk draped eveningwear, delicate hand-beaded floral tulle bodices, and sculptural classical studio silhouettes crafted for flagship luxury editorials.',
        ],
      },
      {
        id: 'vm-ethnic',
        heading: '06. Ethnic & Traditional Fashion',
        paragraphs: [
          'Explores culturally grounded heritage silhouettes, handloom silk weaves, embroidered borders, and heirloom gold-and-pearl jewellery pairings—demonstrating Erica Rose’s adaptability across global traditional fashion narratives.',
        ],
      },
      {
        id: 'vm-western',
        heading: '07. Western & Contemporary Fashion',
        paragraphs: [
          'Highlights sharp contemporary tailoring—structured charcoal-and-ivory tweed jackets, delicate lace-collared silk blouses, and understated European daywear suited for modern luxury lookbooks.',
        ],
      },
      {
        id: 'vm-beauty',
        heading: '08. Beauty, Makeup & Jewellery Campaigns',
        paragraphs: [
          'Focused close-up beauty direction highlighting luminous glass-skin texture, soft rose-coral lip and cheek tones, sleek sculpted hair, and botanical gold-and-pearl drop earrings for luxury cosmetics and fine-jewellery storytelling.',
        ],
      },
      {
        id: 'vm-covers',
        heading: '09. Magazine Covers & Editorial Design',
        paragraphs: [
          'Erica Rose serves as the signature virtual muse for BELLA CULT — Issue 02, Spring 2027 ("The Evolving Icon · Modern Romance"), uniting virtual model creation directly with print-grade editorial cover design.',
        ],
      },
      {
        id: 'vm-lookbooks',
        heading: '10. Fashion Lookbooks & Campaign Collections',
        paragraphs: [
          'Structured into seasonal campaign chapters—such as "The Spring Edit: Effortless Chic for a New Season"—allowing apparel, beauty, and luxury accessories to be presented as cohesive commercial collections.',
        ],
      },
      {
        id: 'vm-direction',
        heading: '11. Creative Direction',
        paragraphs: [
          'The visual direction combines photorealistic fashion imagery, premium editorial aesthetics, refined styling, sophisticated environments and luxury visual storytelling across every frame.',
        ],
      },
    ],
    visualGalleries: [
      {
        id: 'gallery-identity',
        title: 'Erica Rose — Model Identity',
        subtitle: 'Core facial consistency, green eyes & chestnut-brown hair anchors',
        items: [
          {
            src: '/src/assets/images/virtual_muse_about.webp',
            alt: 'Erica Rose Model Identity Portrait in Tailored Tweed',
            caption: 'Primary Identity Reference · Parisian Daylight Study',
            tag: 'Model Identity',
          },
          {
            src: '/src/assets/images/bella_cult_2.png',
            alt: 'Erica Rose Beauty Identity Close-Up',
            caption: 'Facial Continuity & Expression Anchor · Studio Portrait',
            tag: 'Identity Study',
          },
        ],
      },
      {
        id: 'gallery-couture',
        title: 'Luxury Fashion & Couture',
        subtitle: 'Haute-couture silk drapery & hand-embellished tulle silhouettes',
        items: [
          {
            src: '/src/assets/images/bella_cult_2.png',
            alt: 'Erica Rose Floral Embellished Couture Tulle Gown',
            caption: 'Floral-Appliqué Sheer Couture Gown · Parisian Salon',
            tag: 'Haute Couture',
          },
          {
            src: '/src/assets/images/virtual_muse_magazine.png',
            alt: 'Erica Rose Draped Ivory Silk Couture Study',
            caption: 'Draped Ivory Silk & Wind-Swept Motion Editorial',
            tag: 'Couture Editorial',
          },
        ],
      },
      {
        id: 'gallery-beauty',
        title: 'Beauty & Jewellery',
        subtitle: 'Luminous skin direction, cosmetics & floral pearl fine jewellery',
        items: [
          {
            src: '/src/assets/images/bella_cult_2.png',
            alt: 'Erica Rose Luminous Beauty & Wet-Hair Editorial Campaign',
            caption: 'Dewy Radiance Beauty Campaign · Soft Rose Editorial Palette',
            tag: 'Beauty Campaign',
          },
          {
            src: '/src/assets/images/virtual_muse_magazine.png',
            alt: 'Erica Rose Floral Gold & Pearl Drop Earrings Feature',
            caption: 'Botanical Gold & Pearl Drop Earrings · Jewellery Focus',
            tag: 'Fine Jewellery',
          },
        ],
      },
      {
        id: 'gallery-ethnic',
        title: 'Ethnic & Traditional Fashion',
        subtitle: 'Global heritage silhouettes, artisanal weaves & heirloom styling direction',
        items: [
          {
            alt: 'Ethnic & Traditional Heritage Couture Styling Direction for Erica Rose',
            caption: 'Heritage Silk Drapery & Artisanal Embroidery Lookbook Concept',
            tag: 'Ethnic Couture Brief',
            stylingNotes:
              'Preserves Erica Rose’s signature green eyes and chestnut waves paired with woven silk borders, warm ivory-gold brocade, and heirloom pearl-and-kundan ear ornaments.',
            palette: ['#8C4A27', '#D9C3A3', '#F5EDE2', '#11241C'],
          },
          {
            alt: 'Traditional Festive Editorial Direction for Erica Rose',
            caption: 'Traditional Festive Elegance · Architectural Courtyard Concept',
            tag: 'Festive Editorial Brief',
            stylingNotes:
              'Natural golden-hour courtyard lighting, delicate floral hair accents, and breathable handloom textures tailored to modern heritage editorials.',
            palette: ['#9E3B33', '#E9C5C7', '#FAF8F4', '#5F7367'],
          },
        ],
      },
      {
        id: 'gallery-western',
        title: 'Western & Contemporary Fashion',
        subtitle: 'Structured European tailoring, textured bouclé & modern wardrobe',
        items: [
          {
            src: '/src/assets/images/virtual_muse_about.webp',
            alt: 'Erica Rose Tailored Charcoal Bouclé Jacket & Lace Shirt',
            caption: 'Contemporary Parisian Tailoring · Tweed Suiting & Lace Collar',
            tag: 'Western Tailoring',
          },
          {
            src: '/src/assets/images/bella_cult_1.png',
            alt: 'Sculptural Ivory Drapery Contemporary Concept',
            caption: 'Modern Romance · Sculptural Silhouette Edition',
            tag: 'Contemporary Concept',
          },
        ],
      },
      {
        id: 'gallery-covers',
        title: 'Magazine Covers & Editorial Campaigns',
        subtitle: 'BELLA CULT Issue 02 · Spring 2027 print & campaign lockups',
        items: [
          {
            src: '/src/assets/images/virtual_muse_magazine.png',
            alt: 'BELLA CULT Issue 02 Spring 2027 Photographic Cover Featuring Erica Rose',
            caption: 'BELLA CULT Issue 02 · Photographic Cover Edition',
            tag: 'Magazine Cover',
          },
          {
            src: '/src/assets/images/bella_cult_1.png',
            alt: 'BELLA CULT Issue 02 Spring 2027 Sculptural Cover Edition',
            caption: 'BELLA CULT Issue 02 · Sculptural Fine-Art Cover Edition',
            tag: 'Collector Cover',
          },
        ],
      },
    ],
    deliverables: [
      { title: '01. AI Model Identity & Character Development', detail: 'Consistent facial features, green eyes, chestnut hair & editorial presence.' },
      { title: '02. Professional Model Photography', detail: 'Editorial portraits, camera presence, and commercial look-dev framing.' },
      { title: '03. Luxury Fashion Editorial Photography', detail: 'High-fashion location & studio photography tailored for luxury magazines.' },
      { title: '04. Couture & High-Fashion Collections', detail: 'Flowing silk drapery, beaded tulle gowns, and avant-garde silhouettes.' },
      { title: '05. Ethnic & Traditional Fashion', detail: 'Culturally expressive heirloom weaves and traditional editorial concepts.' },
      { title: '06. Western & Contemporary Fashion', detail: 'Structured tweed tailoring and effortless contemporary European styling.' },
      { title: '07. Beauty, Makeup & Jewellery Campaigns', detail: 'Radiant skin campaigns and botanical fine-jewellery close-ups.' },
      { title: '08. Magazine Covers & Editorial Design', detail: 'Featured cover star for BELLA CULT — Issue 02, Spring 2027.' },
      { title: '09. Fashion Lookbooks & Campaign Collections', detail: 'Seasonal multi-look stories and curated commercial collections.' },
      { title: '10. Digital Model Portfolio', detail: 'Structured multi-category digital talent showcase ready for creative agencies.' },
    ],
    capabilitiesAndTools: [
      'Generative AI & AI Image Creation',
      'AI Character Development',
      'Virtual Model Identity Development',
      'Character Consistency & Visual Continuity',
      'AI Fashion Photography',
      'Fashion Art Direction',
      'Editorial Concept Development',
      'Luxury Brand Visual Storytelling',
      'Magazine Cover Design',
      'Beauty & Commercial Campaign Development',
      'AI Video & Creative Production',
      'Digital Portfolio Development',
    ],
    projectOutcome: [
      'VIRTUAL MUSE demonstrates an end-to-end creative approach to developing an original AI fashion model and transforming her identity into a versatile digital modeling portfolio.',
      'The project brings together character creation, visual identity management, fashion photography, editorial campaigns and digital portfolio development.',
    ],
  },
];


