// Site settings that depend on accounts or details the community must provide.
// Leave a value empty ('') until it is confirmed — the site hides or disables
// the related feature instead of guessing.

export const forms = {
  // URL that accepts the Contact form as a standard HTML POST and returns a
  // 2xx status when the message is accepted (for example a Formspree form URL
  // such as 'https://formspree.io/f/xxxxxxx'). Empty = online form disabled.
  contactEndpoint: '',

  // Same as above, for the Join Our Community registration form.
  joinEndpoint: '',

  // Optional: an existing external registration page (e.g. a Google Form).
  // When set, the Join page links to it instead of showing the built-in form.
  registrationUrl: '',
}

export const social = {
  // Full links to the community's pages/groups. Empty = shown as text only.
  facebookUrl: '',
  whatsappUrl: '',
}
