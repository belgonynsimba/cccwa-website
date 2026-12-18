// Accessible form controls: visible labels, hints and errors linked with
// aria-describedby, and aria-invalid on fields that need attention.

const describedBy = (name, hint, error) =>
  [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined

function Messages({ name, hint, error }) {
  return (
    <>
      {hint && <p className="field__hint" id={`${name}-hint`}>{hint}</p>}
      {error && <p className="field__error" id={`${name}-error`}>{error}</p>}
    </>
  )
}

const Label = ({ name, label, required }) => (
  <label htmlFor={name}>
    {label}
    {required ? <span className="field__req" aria-hidden="true"> *</span> : <span className="field__opt"> (optional)</span>}
  </label>
)

export function TextField({ name, label, required, hint, error, as = 'input', form, ...rest }) {
  const Cmp = as
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <Label name={name} label={label} required={required} />
      <Cmp
        id={name}
        name={name}
        value={form.values[name]}
        onChange={form.onChange}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, hint, error)}
        {...rest}
      />
      <Messages name={name} hint={hint} error={error} />
    </div>
  )
}

export function SelectField({ name, label, required, options, placeholder, hint, error, form }) {
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <Label name={name} label={label} required={required} />
      <select
        id={name}
        name={name}
        value={form.values[name]}
        onChange={form.onChange}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, hint, error)}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <Messages name={name} hint={hint} error={error} />
    </div>
  )
}

export function CheckboxGroup({ name, legend, options, hint, error, form }) {
  const selected = form.values[name]
  return (
    <fieldset className={`field field--group${error ? ' field--error' : ''}`} aria-describedby={describedBy(name, hint, error)}>
      <legend>{legend}<span className="field__opt"> (optional)</span></legend>
      <div className="checkbox-grid">
        {options.map((o) => (
          <label className="checkbox" key={o.value}>
            <input
              type="checkbox"
              name={name}
              value={o.value}
              checked={selected.includes(o.value)}
              onChange={form.onChange}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      <Messages name={name} hint={hint} error={error} />
    </fieldset>
  )
}

// Hidden from people (visually and from assistive tech); bots tend to fill it.
export function Honeypot({ form }) {
  return (
    <div className="hp" aria-hidden="true">
      <label htmlFor="_gotcha">Leave this field empty</label>
      <input id="_gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={form.onHoneypot} />
    </div>
  )
}
