import { forms } from '../config.js'
import { contactTopics } from '../data/site.js'
import { queryParam } from '../lib/forms.js'
import useForm from './useForm.js'
import FormShell from './FormShell.jsx'
import { SelectField, TextField } from './FormFields.jsx'

const rules = {
  name: { label: 'Name', required: true, maxLength: 100 },
  email: { label: 'Email', required: true, email: true, maxLength: 200 },
  topic: { label: 'Topic' },
  message: { label: 'Message', required: true, maxLength: 3000, requiredMessage: 'Please write a short message.' },
}

const topicFromQuery = () => {
  const t = queryParam('topic')
  return t === 'support' ? 'Supporting the community' : t === 'join' ? 'Joining the community' : ''
}

export default function ContactForm() {
  const form = useForm({
    initial: { name: '', email: '', topic: topicFromQuery(), message: '' },
    rules,
    endpoint: forms.contactEndpoint,
    extra: { _subject: 'Website contact message', form: 'contact' },
  })
  const e = form.errors
  return (
    <FormShell
      form={form}
      rules={rules}
      enabled={Boolean(forms.contactEndpoint)}
      label="Contact us"
      submitLabel="Send message"
      successTitle="Message received"
      successText="Thank you — your message was delivered to our community team."
    >
      <div className="form-row">
        <TextField form={form} name="name" label="Name" required autoComplete="name" maxLength={100} error={e.name} />
        <TextField form={form} name="email" label="Email" type="email" required autoComplete="email" maxLength={200} error={e.email} />
      </div>
      <SelectField form={form} name="topic" label="Topic" options={contactTopics} placeholder="Choose a topic…" error={e.topic} />
      <TextField form={form} as="textarea" name="message" label="Message" required rows={6} maxLength={3000} error={e.message} />
    </FormShell>
  )
}
