import { pageHref } from '../lib/links.js'
import Icon from './Icon.jsx'

// Button-styled link. variant: primary | secondary | light | text
export function ButtonLink({ to, query, href, variant = 'primary', icon, arrow, children, ...rest }) {
  return (
    <a className={`btn btn--${variant}`} href={href ?? pageHref(to, query)} {...rest}>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {arrow && <Icon name="arrow" size={18} className="btn__arrow" />}
    </a>
  )
}
