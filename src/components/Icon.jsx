import {
  IconAlertCircle, IconArchive, IconArrowRight, IconBible, IconBrandFacebook, IconBrandWhatsapp,
  IconCalendarEvent, IconCalendarPlus, IconChevronLeft, IconChevronRight, IconCircleCheck, IconClock,
  IconConfetti, IconCross, IconDirections, IconFlower, IconHeart, IconHeartHandshake, IconLoader2,
  IconMail, IconMapPin, IconMenu2, IconMessageCircle, IconMusic, IconPhone, IconPhoto, IconPray, IconShield,
  IconStar, IconUserPlus, IconUsers, IconVideo, IconWorld, IconX,
} from '@tabler/icons-react'

const icons = {
  alert: IconAlertCircle, archive: IconArchive, arrow: IconArrowRight, bible: IconBible,
  facebook: IconBrandFacebook, whatsapp: IconBrandWhatsapp, calendar: IconCalendarEvent,
  'calendar-plus': IconCalendarPlus, prev: IconChevronLeft, next: IconChevronRight,
  check: IconCircleCheck, clock: IconClock, confetti: IconConfetti, cross: IconCross,
  directions: IconDirections, flower: IconFlower, heart: IconHeart, handshake: IconHeartHandshake,
  loader: IconLoader2, mail: IconMail, pin: IconMapPin, menu: IconMenu2, message: IconMessageCircle,
  music: IconMusic, phone: IconPhone, photo: IconPhoto, pray: IconPray, shield: IconShield, star: IconStar,
  'user-plus': IconUserPlus, users: IconUsers, video: IconVideo, world: IconWorld, close: IconX,
}

// Decorative by default; pass `label` when the icon carries meaning on its own.
export default function Icon({ name, size = 22, label, className }) {
  const Cmp = icons[name]
  if (!Cmp) return null
  return (
    <Cmp
      size={size}
      stroke={1.5}
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
    />
  )
}
