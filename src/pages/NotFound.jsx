import PageHero from '../components/PageHero.jsx'
import { ButtonLink } from '../components/Link.jsx'

export default function NotFound() {
  return (
    <PageHero eyebrow="Page not found" title="We couldn't find that page" intro="The page may have moved. These links will help you find your way.">
      <ButtonLink to="home" variant="primary">Go to the home page</ButtonLink>
      <ButtonLink to="mass" variant="light">Mass &amp; prayer times</ButtonLink>
      <ButtonLink to="contact" variant="light">Contact us</ButtonLink>
    </PageHero>
  )
}
