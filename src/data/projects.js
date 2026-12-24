// Add, remove or edit projects here. Each one gets its own page at /projects/<slug>.
// The homepage shows the first 6 with `featured: true`, in this order.
// To use your own images, put them in public/projects/ and write 'projects/my-file.jpg'.
const stock = (seed) => `https://picsum.photos/seed/${seed}/1200/750`

function placeholder(slug, title, type, summary, featured = true) {
  const isWeb = type === 'web'
  return {
    slug,
    title,
    type,
    featured,
    summary,
    description: [
      `${summary} This is placeholder text: describe the idea behind ${title} and who it is for.`,
      'Then share your process, the challenges you ran into and what you learned.',
    ],
    tools: isWeb ? ['React', 'JavaScript', 'CSS'] : ['Procreate', 'After Effects'],
    thumbnail: stock(`${slug}-cover`),
    gallery: [stock(`${slug}-1`), stock(`${slug}-2`)],
    // Web projects can have links, e.g. { label: 'Live site', href: 'https://…' }
    links: isWeb ? [{ label: 'View code', href: 'https://github.com/Lila-EV' }] : [],
  }
}

export const projects = [
  {
  slug: 'floreciendo',
  title: 'Floreciendo',
  type: 'art',
  featured: true,
  summary: 'An animated film fusing Honduran mythology and modern day relief efforts.',
  description: [
    'Floreciendo is a multimedia film that combines paper puppets, hand drawn animation, and digital editing techniques. It was featured in The Americas Film Festival of New York 2026 and The Lift Off Global Network Film Sessions 2026',
    'Floreciendo is based on my experience growing up invovled in community relief projects in Honduras. I wanted to highlight the communities affected by natural disasters as well as the collaboration and love that comes through in the face of tragedy.',
  ],
  tools: ['Dragonframe', 'After Effects', 'Paper Puppets', 'Photoshop', 'Toon Boom Harmony', 'Procreate'],
  thumbnail: 'https://files.catbox.moe/9d3vfv.jpg',
  gallery:[],
  links: [],
  youtube: 'kEwP_xtCaHo',
},
  {
  slug: 'cook-with-me',
  title: 'Cook With Me',
  type: 'web',
  featured: true,
  summary: 'A cooking app that works with you!',
  description: [
    'A Rails based web app to help busy cooks work with ingredients they already have with a built-in AI assistant that can edit recipes based on input given by the user, at any time of the process.',
    'I worked as lead developer on the project, translating product requirements into features, including favourites and recents functionality. Used Claude Code to help develop AI agent logic that lets users update and edit recipes from natural-language requests, and debugged the edge cases this created.',
  ],
  tools: ['Ruby on Rails', 'PostgresSQL','HTML/CSS', 'JavaScript', 'Ruby LLM', 'Figma', 'The MealDB', 'Claude Code'],
  thumbnail: 'https://files.catbox.moe/75ogvn.png',
  gallery: [],
  links: [{ label: 'View the code', href: 'https://github.com/Lila-EV/cook-with-me' }],
},
{
  slug: 'travel genie',
  title: 'Travel Genie',
  type: 'web',
  featured: true,
  summary: 'Plan your itinerary, organize your trip, and get suggestions!',
  description: [
    "Let's make your dream trip, a reality! A Rails based web app to plan itineraries and organize trips with a built-in AI travel assistant.",
    "I worked as a lead developer and pitched the idea for the product. Specifically focusing on backend services and APIs that support the AI assistant. Designed and built the user interface and visual identity",
  ],
  tools: ['Ruby on Rails', 'HTML/CSS', 'JavaScript', 'RubyLLM'],
  thumbnail: 'https://files.catbox.moe/kyjivl.jpg',
  gallery: [],
  links: [{ label: 'View the code', href: 'https://github.com/Lila-EV/travel-genie' }],
  youtube: 'ojR_xWlct6k',
},
{
  slug: "pandora's jar",
  title: "Pandora's Jar",
  type: 'art',
  featured: true,
  summary: "An animated film about the mistranslation of Pandora's Jar",
  description: [
    "A work in progress. Pandora's myth has been mistranslated and misrepresented for millenia. The most common version of the myth is the one where Pandora opens a box, what if it was never a box to begin with?",
    "This project was made possible thanks to the ArtsLink NB Creation Grant."
  ],
  tools: ['Blender','Photoshop', 'DavinciResolve','Eagle Animation','Krita', 'Animlab'],
  thumbnail: 'projects/coral-reef-cover.jpg',
  gallery: [  'projects/my-image-1.jpg',
  'projects/my-image-2.jpg',
  'projects/my-image-3.jpg',
  'projects/my-image-4.jpg',],
  links: [],
},
{
  slug: 'starborn',
  title: 'Starborn',
  type: 'art',
  featured: true,
  summary: 'An animated film retelling the Birth of Venus.',
  description: [
    'A retelling of the Greek Myth the Birth of Aphrodite. Told through paper puppets, featured in the Boston Silver Screen Festival 2025.',
  ],
  tools: ['Dragonframe', 'After Effects', 'Paper Puppets', 'Photoshop', 'Toon Boom Harmony'],
  thumbnail: 'https://files.catbox.moe/a8tdom.jpg',
  gallery: [  'projects/my-image-1.jpg',
  'projects/my-image-2.jpg',
  'projects/my-image-3.jpg',
  'projects/my-image-4.jpg',],
  links: [],
  youtube: 'L-jrvp6j9-k',
},
{
  slug: 'in your garden',
  title: "In Your Garden",
  type: 'art',
  featured: true,
  summary: 'Animated music video collaboration with Julie Rhodes',
  description: [
    'I acted as director, colourist, lead designer, and animator for the music video "In your Garden" by Julie Rhodes.',
    'Facilitated by Liz Keene.',
  ],
  tools: ['ToonBoom Harmony', 'After Effects', 'Photoshop', 'Google Sheets'],
  thumbnail: 'https://files.catbox.moe/5vfezz.jpg',
  gallery: [],
  links: [],
  youtube: 'uKhKq1gaAq0',
},
{
  slug: 'All in a days work',
  title: "All in a day's work",
  type: 'art',
  featured: true,
  summary: 'An animated film about the life of a flower shop owner',
  description: [
    'A 2D animated film of the life of a flower shop owner.',
  ],
  tools: ['ToonBoom Harmony', 'After Effects', 'Photoshop'],
  thumbnail: 'https://files.catbox.moe/8gtvpz.jpg',
  gallery: [],
  links: [],
  youtube: 'BaqyQqskiNY',
},
]

export const typeLabels = { art: 'Creative', web: 'Web App' }
