import { useEffect, useRef } from 'react'
import { site } from '../data/site.js'
import Icon from './Icon.jsx'
import { Honeypot } from './FormFields.jsx'

// Wraps a form with: the "not yet enabled" notice, an error summary, honest
// status messages, spam protection and a submit button with a busy state.
export default function FormShell({ form, enabled, rules, submitLabel, successTitle, successText, children, label }) {
  const errorList = Object.entries(form.errors)
  const busy = form.status === 'submitting'
  const summaryRef = useRef(null)
  const statusRef = useRef(null)

  // Move keyboard/screen-reader focus to the error summary or the result message.
  useEffect(() => {
    if (!form.focusRequest) return
    const el = form.focusRequest.target === 'summary' ? summaryRef.current : statusRef.current
    el?.focus()
  }, [form.focusRequest])
  return (
    <div className="form-card">
      {!enabled && (
        <div className="notice notice--info" role="note">
          <Icon name="mail" size={22} />
          <div>
            <p className="notice__title">Online submissions are not switched on yet</p>
            <p>
              This form will open once the community confirms where messages should be delivered.
              Until then, please email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      )}

      <div ref={statusRef} tabIndex={-1} className="form-status" role={form.status === 'error' ? 'alert' : 'status'}>
        {form.status === 'success' && (
          <div className="notice notice--success">
            <Icon name="check" size={22} />
            <div><p className="notice__title">{successTitle}</p><p>{successText}</p></div>
          </div>
        )}
        {form.status === 'error' && (
          <div className="notice notice--error">
            <Icon name="alert" size={22} />
            <div>
              <p className="notice__title">Not sent</p>
              <p>{form.message} You can also reach us at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
            </div>
          </div>
        )}
      </div>

      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} className="notice notice--error" role="alert">
          <Icon name="alert" size={22} />
          <div>
            <p className="notice__title">Please check {errorList.length === 1 ? 'one field' : `${errorList.length} fields`}</p>
            <ul>
              {errorList.map(([name, msg]) => (
                <li key={name}><a href={`#${name}`}>{rules[name].label}: {msg}</a></li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <form noValidate onSubmit={form.onSubmit} aria-label={label} aria-busy={busy || undefined}>
        <fieldset disabled={!enabled || busy} className="form-fields">
          <p className="form-required-note"><span aria-hidden="true">*</span> Required</p>
          {children}
          <Honeypot form={form} />
          <button type="submit" className="btn btn--primary btn--block">
            {busy ? <><Icon name="loader" size={18} className="spin" /><span>Sending…</span></> : <><span>{submitLabel}</span><Icon name="arrow" size={18} /></>}
          </button>
        </fieldset>
      </form>
    </div>
  )
}
