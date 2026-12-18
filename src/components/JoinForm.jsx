import { forms } from '../config.js'
import { ministries } from '../data/site.js'
import { queryParam } from '../lib/forms.js'
import useForm from './useForm.js'
import FormShell from './FormShell.jsx'
import { CheckboxGroup, TextField } from './FormFields.jsx'

const rules = {
  firstName: { label: 'First name', required: true, maxLength: 80 },
  lastName: { label: 'Last name', required: true, maxLength: 80 },
  email: { label: 'Email', required: true, email: true, maxLength: 200 },
  phone: { label: 'Phone', phone: true },
  interests: { label: 'Interests' },
  message: { label: 'About you', maxLength: 3000 },
}

const interestOptions = [
  ...ministries.map((m) => ({ value: m.title, label: m.title })),
  { value: 'General Membership', label: 'General membership' },
]

const fromQuery = () => {
  const m = ministries.find((x) => x.id === queryParam('ministry'))
  return m ? [m.title] : []
}

export default function JoinForm() {
  const form = useForm({
    initial: { firstName: '', lastName: '', email: '', phone: '', interests: fromQuery(), message: '' },
    rules,
    endpoint: forms.joinEndpoint,
    extra: { _subject: 'New community registration', form: 'join' },
  })
  const e = form.errors
  return (
    <FormShell
      form={form}
      rules={rules}
      enabled={Boolean(forms.joinEndpoint)}
      label="Register with the community"
      submitLabel="Send registration"
      successTitle="Registration received"
      successText="Thank you and welcome! Your registration was delivered to our community team."
    >
      <div className="form-row">
        <TextField form={form} name="firstName" label="First name" required autoComplete="given-name" maxLength={80} error={e.firstName} />
        <TextField form={form} name="lastName" label="Last name" required autoComplete="family-name" maxLength={80} error={e.lastName} />
      </div>
      <div className="form-row">
        <TextField form={form} name="email" label="Email" type="email" required autoComplete="email" maxLength={200} error={e.email} />
        <TextField form={form} name="phone" label="Phone" type="tel" autoComplete="tel" maxLength={20} error={e.phone} />
      </div>
      <CheckboxGroup form={form} name="interests" legend="I'm interested in" options={interestOptions} error={e.interests} />
      <TextField form={form} as="textarea" name="message" label="Tell us a little about yourself" rows={5} maxLength={3000} error={e.message} />
    </FormShell>
  )
}
