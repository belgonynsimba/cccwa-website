import { useEffect, useRef, useState } from 'react'
import { SubmitError, submitForm, validate } from '../lib/forms.js'

// State and submit flow for a form posting to `endpoint`.
// status: idle | submitting | success | error
export default function useForm({ initial, rules, endpoint, extra = {} }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const startedAt = useRef(0)
  const [focusRequest, setFocusRequest] = useState(null)

  useEffect(() => { startedAt.current = Date.now() }, [])

  const onChange = (e) => {
    const { name, type, value, checked } = e.target
    const next = type === 'checkbox'
      ? { ...values, [name]: checked ? [...values[name], value] : values[name].filter((v) => v !== value) }
      : { ...values, [name]: value }
    setValues(next)
    if (attempted) setErrors(validate(next, rules))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return
    setAttempted(true)
    const errs = validate(values, rules)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus('idle')
      setFocusRequest({ target: 'summary', at: Date.now() })
      return
    }
    setStatus('submitting')
    setMessage('')
    try {
      await submitForm(endpoint, { ...values, ...extra }, { startedAt: startedAt.current, honeypot })
      setValues(initial)
      setAttempted(false)
      setErrors({})
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof SubmitError ? err.message : 'Something went wrong. Your message was not sent.')
    }
    setFocusRequest({ target: 'status', at: Date.now() })
  }

  return {
    values, errors, status, message, honeypot, focusRequest,
    onChange, onSubmit, onHoneypot: (e) => setHoneypot(e.target.value),
  }
}
