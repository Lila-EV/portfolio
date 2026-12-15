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
  placeholder('coral-reef', 'Coral Reef', 'art', 'An illustrated world beneath the waves.'),
  placeholder('tidepool', 'Tidepool', 'web', 'A cosy web app for collecting little finds.'),
  {...placeholder('moonjelly', 'Moonjelly', 'art', 'A short looping animation about drifting.'), youtube: 'izGwDsrQ1eQ' },
  placeholder('lighthouse', 'Lighthouse', 'web', 'A task manager that keeps you on course.'),
  placeholder('driftwood', 'Driftwood', 'art', 'Character designs and storyboards.'),
  placeholder('seaglass', 'Seaglass', 'web', 'A list app for films worth watching.'),
  placeholder('pearl', 'Pearl', 'art', 'A series of colour studies.'),
  placeholder('current', 'Current', 'web', 'A tiny word game.'),
]

export const typeLabels = { art: 'Creative', web: 'Web App' }
