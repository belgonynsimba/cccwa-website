import { site } from '../data/site.js'

const TZ = site.timeZone

// Current date/time parts in the community's time zone (Pacific).
export function nowInTz(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short',
    }).formatToParts(now).map((p) => [p.type, p.value]),
  )
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday)
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    weekday,
  }
}

// Calendar-date arithmetic on 'YYYY-MM-DD' strings (time-zone independent).
function toUtcDate(ymd) {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d, 12))
}
export function addDays(ymd, days) {
  const dt = toUtcDate(ymd)
  dt.setUTCDate(dt.getUTCDate() + days)
  return dt.toISOString().slice(0, 10)
}

const toMinutes = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m }

// Next occurrence of a weekly gathering; today counts until its start time
// (no duration is assumed).
export function nextWeekly({ weekday, time }, now = new Date()) {
  const t = nowInTz(now)
  let delta = (weekday - t.weekday + 7) % 7
  if (delta === 0 && t.minutes >= toMinutes(time)) delta = 7
  return { date: addDays(t.date, delta), isToday: delta === 0 }
}

export function formatDate(ymd, opts = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) {
  return new Intl.DateTimeFormat('en-US', { ...opts, timeZone: 'UTC' }).format(toUtcDate(ymd))
}

export function formatTime(hhmm) {
  if (!hhmm) return ''
  const [h, m] = hhmm.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

export function dateParts(ymd) {
  return {
    day: formatDate(ymd, { day: '2-digit' }),
    month: formatDate(ymd, { month: 'short' }),
    year: formatDate(ymd, { year: 'numeric' }),
  }
}

// Split confirmed events into upcoming (soonest first) and past (latest first).
export function splitEvents(events, now = new Date()) {
  const today = nowInTz(now).date
  const sorted = [...events].sort((a, b) => (a.date + (a.startTime ?? '')).localeCompare(b.date + (b.startTime ?? '')))
  return {
    upcoming: sorted.filter((e) => (e.endDate ?? e.date) >= today),
    past: sorted.filter((e) => (e.endDate ?? e.date) < today).reverse(),
  }
}

// ---- Calendar & directions (only offered when date, start time, end time or
// confirmed length, and address are all known — durations are never guessed)

export const hasConfirmedLocation = (loc) => Boolean(loc?.address)
export const canAddToCalendar = (e) =>
  Boolean(e.date && e.startTime && (e.endTime || e.durationMinutes) && hasConfirmedLocation(e.location))

export function directionsUrl(loc) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`
}

const compact = (ymd, hhmm) => `${ymd.replaceAll('-', '')}T${hhmm.replace(':', '')}00`

function endOf(e) {
  if (e.endTime) return { date: e.endDate ?? e.date, time: e.endTime }
  const end = toMinutes(e.startTime) + e.durationMinutes
  return { date: addDays(e.date, Math.floor(end / 1440)), time: `${String(Math.floor((end % 1440) / 60)).padStart(2, '0')}:${String(end % 60).padStart(2, '0')}` }
}

const locationText = (loc) => [loc.name, loc.address].filter(Boolean).join(', ')

export function googleCalendarUrl(e) {
  const end = endOf(e)
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${compact(e.date, e.startTime)}/${compact(end.date, end.time)}`,
    ctz: TZ,
    details: e.description ?? '',
    location: locationText(e.location),
  })
  return `https://calendar.google.com/calendar/render?${q}`
}

const icsEscape = (s) => String(s).replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')

export function icsDataUrl(e) {
  const end = endOf(e)
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CCCWA//Website//EN', 'BEGIN:VEVENT',
    `UID:${e.id}@cccwa-website`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART;TZID=${TZ}:${compact(e.date, e.startTime)}`,
    `DTEND;TZID=${TZ}:${compact(end.date, end.time)}`,
    `SUMMARY:${icsEscape(e.title)}`,
    `LOCATION:${icsEscape(locationText(e.location))}`,
    e.description ? `DESCRIPTION:${icsEscape(e.description)}` : null,
    'END:VEVENT', 'END:VCALENDAR',
  ].filter(Boolean)
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}
