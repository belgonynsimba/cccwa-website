// Christmas Mass photo, used from its original location in images/ (Vite
// fingerprints and copies it into the build).
import christmasMassPhotoUrl from '../../images/Messe de Noel.JPG'

// The file name contains spaces, which would split a srcset entry. Encode
// only the spaces (the built URL may already be percent-encoded).
const christmasMassPhoto = christmasMassPhotoUrl.replaceAll(' ', '%20')

// All public content lives here. It comes from the community's original
// website and details the community has since confirmed. Do not add clergy,
// leadership, affiliations, schedules or events until they are confirmed.
// Choir information and the choir schedule live in ./choir.js.

export const site = {
  name: 'Congolese Catholic Community of Washington State',
  shortName: 'Congolese Catholic Community',
  region: 'Washington State',
  tagline: 'United in faith. Rooted in our heritage.',
  intro:
    'A welcoming Congolese Catholic community in Washington State, growing together through prayer, worship, service, and fellowship.',
  // General community email (cccwa.org mail is hosted by Google Workspace).
  email: 'info@cccwa.org',
  timeZone: 'America/Los_Angeles',
}

// Homepage welcome text (provided by the community).
export const homeWelcome = {
  eyebrow: 'Welcome to Our Community',
  headline: [
    ['United in ', 'faith.'],
    ['Rooted in ', 'heritage.'],
    ['Growing in ', 'love.'],
  ],
  body: 'We are the Congolese Catholic Community of Washington State—a family united in Christ, celebrating our rich heritage and sharing the joy of the Gospel. Through prayer, worship, service, and fellowship, we nurture our faith, support one another, and pass our traditions to the next generation.',
  invitation: 'Whether you are reconnecting with your roots or joining us for the first time, there is a place for you here.',
}

// Usual gathering place (provided by the community).
export const gatheringPlace = {
  name: 'Our Lady Queen of Heaven Church',
  address: '14601 A St S, Tacoma, WA 98444',
  city: 'Tacoma, Washington',
  note: 'We meet here most of the time. Please confirm the location and schedule before attending.',
}

// Community & choir contact (provided by the community).
export const communityContact = {
  role: 'Community & Choir Contact',
  name: 'Belgony Nsimba',
  phone: '206-823-4047',
  tel: '+12068234047',
  email: 'belgony.nsimba@cccwa.org',
  note: 'Contact Belgony for community information or choir participation.',
}

export const scripture = {
  text: 'Where two or three gather in my name, there I am with them.',
  reference: 'Matthew 18:20',
}

// Pages, in navigation order. `file` is the built page (flat .html files work
// on any static host, at the domain root or in a sub-folder).
export const pages = {
  home: { label: 'Home', file: './' },
  about: { label: 'About', file: 'about.html' },
  mass: { label: 'Mass & Prayer', file: 'mass-prayer.html' },
  ministries: { label: 'Ministries', file: 'ministries.html' },
  choir: { label: 'Choir', file: 'choir.html', parent: 'ministries' },
  events: { label: 'Events', file: 'events.html' },
  archive: { label: 'Past Events', file: 'events-archive.html', parent: 'events' },
  gallery: { label: 'Gallery', file: 'gallery.html' },
  join: { label: 'Join Our Community', file: 'join.html' },
  support: { label: 'Support', file: 'support.html' },
  contact: { label: 'Contact', file: 'contact.html' },
}

export const mainNav = ['home', 'about', 'mass', 'ministries', 'events', 'gallery', 'contact']

// Weekly community Mass (confirmed). This is separate from the choir's
// appearances, which follow their own schedule in ./choir.js.
export const sundayMass = {
  title: 'Sunday Mass',
  weekday: 0, // Sunday
  time: '11:00',
  displayTime: '11:00 AM',
  location: gatheringPlace,
}

export const weeklyGatherings = [
  {
    icon: 'cross',
    title: 'Sunday Mass',
    when: 'Every Sunday, 11:00 AM',
    detail: 'Our community gathers for Mass at Our Lady Queen of Heaven Church.',
  },
  {
    icon: 'pray',
    title: 'Prayer Group',
    when: 'Fridays, 7:00 PM',
    detail: 'A weekly gathering for prayer.',
  },
  {
    icon: 'bible',
    title: 'Bible Study',
    when: 'Friday evenings',
    detail: 'Weekly Scripture study in a bilingual, welcoming environment.',
  },
  {
    icon: 'music',
    title: 'Choir Rehearsal',
    when: 'Saturday mornings',
    detail: 'Rehearsals for the Congolese Catholic Choir.',
  },
  {
    icon: 'confetti',
    title: 'Fellowship',
    when: 'After Sunday Mass',
    detail: 'Shared meals, conversation, and celebration of life events.',
  },
]

export const values = [
  { icon: 'heart', title: 'Faith', text: 'Grounded in Catholic teaching and the sacramental life of the Church.' },
  { icon: 'users', title: 'Community', text: 'A welcoming family where every member is known, loved, and supported.' },
  { icon: 'world', title: 'Heritage', text: 'Honoring the beauty of Congolese culture, language, and tradition.' },
]

export const about = {
  heading: 'A Family Far From Home, Close to God',
  paragraphs: [
    'Founded to serve Congolese Catholics in Washington State, our community is a spiritual home for families, students, and individuals from the Democratic Republic of Congo and beyond.',
    'We celebrate the richness of Congolese culture through music, language, and tradition, while remaining deeply rooted in the universal Catholic faith.',
    'Whether you are new to the state, looking for community, or simply seeking a place to worship — you are warmly welcome here.',
  ],
}

export const ministries = [
  {
    id: 'choir',
    icon: 'music',
    title: 'Choir',
    desc: 'Our vibrant choir leads the community in worship through Congolese sacred music, hymns in French, Lingala, and Swahili.',
    participation: 'Rehearsals every Saturday morning.',
    media: { href: 'choir.html', label: 'Choir page & 2027 schedule' },
    contactPerson: true,
  },
  {
    id: 'youth',
    icon: 'star',
    title: 'Youth Group',
    desc: 'A faith-filled space for young people to grow spiritually, build friendships, and discover their calling. Activities, retreats, and service projects.',
    participation: 'Open to young people aged 13–25.',
  },
  {
    id: 'women',
    icon: 'flower',
    title: "Women's Group",
    desc: "A sisterhood of faith and support for women of all ages, offering prayer, sharing, and mutual encouragement through life's seasons.",
    participation: 'Monthly gatherings.',
  },
  {
    id: 'men',
    icon: 'shield',
    title: "Men's Group",
    desc: 'Brotherhood grounded in Catholic values. Men gather for prayer, reflection, mentorship, and community service — supporting each other as fathers, husbands, and leaders.',
    participation: 'Contact us for gathering details.',
  },
  {
    id: 'fellowship',
    icon: 'confetti',
    title: 'Fellowship',
    desc: 'The community gathers for shared meals, conversation, and celebration of life events. No one eats alone here.',
    participation: 'After each Sunday Mass.',
  },
  {
    id: 'bible-study',
    icon: 'bible',
    title: 'Bible Study',
    desc: 'Weekly Scripture study open to all members. We journey through the Word of God together in a bilingual, welcoming environment.',
    participation: 'Every Friday evening.',
  },
]

// Confirmed events only. Example:
// {
//   id: 'cultural-day-2027',
//   title: 'Community Fellowship Lunch & Cultural Day',
//   date: '2027-06-19',          // YYYY-MM-DD (Pacific time)
//   startTime: '12:00',          // 24-hour, optional
//   endTime: '15:00',            // optional
//   category: 'Fellowship',
//   description: '…',
//   location: { name: 'Parish Hall', address: '123 Example St, Seattle, WA' }, // address optional
// }
// Events move to the Past Events archive automatically after their date.
export const events = []

// Confirmed announcements only: { id, title, date: 'YYYY-MM-DD', body }
export const announcements = []

// Gallery albums. Photos live in /public/media/photos as two sizes
// (<name>-800.jpg and <name>-1600.jpg); see README for how to add more.
// Captions describe only what the community's own files show.
const photo = (name, alt, caption) => ({
  type: 'image',
  src: `media/photos/${name}-1600.jpg`,
  thumb: `media/photos/${name}-800.jpg`,
  srcSet: `media/photos/${name}-800.jpg 800w, media/photos/${name}-1600.jpg 1600w`,
  width: 1600,
  height: 1200,
  alt,
  caption,
})
const video = (name, title, width, height) => ({
  type: 'video',
  src: `media/videos/${name}.mp4`,
  poster: `media/videos/${name}-poster.jpg`,
  width,
  height,
  title,
})

export const photos = {
  christmasMass: {
    ...photo('christmas-mass',
      'Christmas Mass group photo: about forty community members, many wearing red scarves and red bow ties, gather on the altar steps around two smiling celebrants in cream and gold vestments, beneath a crucifix with Christmas wreaths on either side.',
      'Christmas Mass'),
    src: christmasMassPhoto,
    srcSet: `media/photos/christmas-mass-800.jpg 800w, ${christmasMassPhoto} 1600w`,
  },
  baptismMass: photo('baptism-mass',
    'A large group, many dressed in red and white, stands before the altar with a celebrant in red vestments; a woman in white holds a baby.',
    'Baptism Mass'),
  afterMass: photo('after-mass',
    'Community members, many in colorful African-print clothing, stand together outdoors in front of a church on a sunny day.',
    'After Mass'),
  gathering: photo('gathering-after-mass',
    'Community members, some in colorful African-print dresses, pose together in a bright hall with a tall wood-framed window.',
    'Community gathering'),
  celebration: photo('celebration',
    'Community members stand with a priest behind a table of desserts, beneath a farewell banner.',
    'A community celebration'),
  picnic: photo('picnic',
    'Smiling community members gather outdoors at sunset, some kneeling in front.',
    'Community picnic'),
}

export const galleryAlbums = [
  {
    id: 'worship',
    title: 'Worship & Sacraments',
    items: [photos.christmasMass, photos.baptismMass],
  },
  {
    id: 'christmas-party',
    title: 'Samoa Saint Peter Chanel Christmas Party',
    description: 'Christmas songs performed at the Samoa Saint Peter Chanel Christmas Party. Videos have controls and start only when you press play.',
    // Titles come from the community's video file names.
    items: [
      video('christmas-party-les-anges', '“Les anges dans nos campagnes” — Nsango Enene', 576, 1024),
      video('christmas-party-nzambe-lokumu', '“Nzambe Lokumu” — Nsango Enene', 576, 1024),
      video('christmas-party-nsango-enene', 'Nsango Enene', 1024, 576),
    ],
  },
  {
    id: 'community',
    title: 'Community Life',
    items: [photos.afterMass, photos.gathering, photos.celebration, photos.picnic],
  },
  {
    id: 'choir',
    title: 'Choir',
    description: 'Our choir leads the community in worship through Congolese sacred music. Videos have controls and start only when you press play.',
    contactPerson: true,
    items: [
      video('agneau-de-dieu', '“Agneau de Dieu” (Lamb of God)', 832, 464),
      video('ave-sanctus', '“Ave Sanctus”', 480, 848),
      video('eh-mfumue', '“Eh Mfumue”', 832, 464),
      video('tokobondela-yo', '“Tokobondela yo”', 480, 848),
    ],
  },
]

export const contactTopics = [
  'General question',
  'Joining the community',
  'Ministries',
  'Supporting the community',
  'Other',
]
