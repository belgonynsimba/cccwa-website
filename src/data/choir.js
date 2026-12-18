// Congolese Catholic Choir — the single source for choir information and the
// 2027 schedule. The homepage card, choir page, events pages and calendar
// links all read from this file.
//
// The schedule is listed explicitly, date by date, as provided by the
// community. It is NOT generated from a "fourth Sunday" rule: it includes
// Saturday appearances, different Mass times and a fifth-Sunday date.
//
// Times are local (America/Los_Angeles), 24-hour. The community supplied
// "8:30" and "4:00"; these are read as 8:30 AM and 4:00 PM (pending review).

import { gatheringPlace } from './site.js'

export const choir = {
  name: 'Congolese Catholic Choir',
  purpose:
    'Our vibrant choir leads the community in worship through Congolese sacred music, hymns in French, Lingala, and Swahili.',
  usualPattern:
    'The Congolese Catholic Choir generally sings at Our Lady Queen of Heaven around the fourth weekend of the month. The schedule below lists the exact dates and times.',
  rehearsals: 'Rehearsals every Saturday morning.',
  // Length used for Add to Calendar links (confirmed by the community).
  durationMinutes: 120,
  location: gatheringPlace,
}

export const choirSchedule = [
  { date: '2027-01-24', time: '08:30' },
  { date: '2027-02-28', time: '11:00' },
  { date: '2027-03-27', time: '20:00', note: 'Easter Vigil — combined OLQH choirs' },
  { date: '2027-04-25', time: '08:30' },
  { date: '2027-05-23', time: '11:00' },
  { date: '2027-06-26', time: '16:00' },
  { date: '2027-07-25', time: '08:30' },
  { date: '2027-08-29', time: '11:00' },
  { date: '2027-09-25', time: '16:00' },
  { date: '2027-10-24', time: '08:30' },
  { date: '2027-11-28', time: '11:00' },
  { date: '2027-12-18', time: '16:00', note: 'Fourth Sunday of Advent vigil' },
]

// Each appearance in the same shape as other events, so it can be shown in
// event lists and given Add to Calendar links.
export const choirAppearances = choirSchedule.map((a) => ({
  id: `choir-${a.date}`,
  kind: 'choir',
  title: a.note ?? `${choir.name} sings at Our Lady Queen of Heaven`,
  date: a.date,
  startTime: a.time,
  durationMinutes: choir.durationMinutes,
  category: 'Choir',
  note: a.note,
  description: a.note
    ? `${choir.name} — ${a.note}.`
    : `The ${choir.name} sings at Our Lady Queen of Heaven.`,
  location: gatheringPlace,
}))
