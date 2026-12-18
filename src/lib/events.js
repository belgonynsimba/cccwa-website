import { events } from '../data/site.js'
import { choirAppearances } from '../data/choir.js'
import { splitEvents } from './dates.js'

// Confirmed community events plus the choir's scheduled appearances, split
// into upcoming (soonest first) and past (latest first). An item moves to the
// past the day after it takes place (Pacific time).
export const allEvents = () => splitEvents([...events, ...choirAppearances])
export const choirTimeline = () => splitEvents(choirAppearances)
