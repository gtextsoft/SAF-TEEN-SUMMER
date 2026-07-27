import { useId } from 'react'
import { cn } from '@/lib/utils'

const control =
  'w-full rounded-xl border bg-white px-4 py-3 text-brand-950 transition-colors ' +
  'placeholder:text-brand-400 focus:outline-none ' +
  'disabled:cursor-not-allowed disabled:bg-brand-50'

function shell(error) {
  return cn(
    control,
    error
      ? 'border-red-400 focus:border-red-500'
      : 'border-brand-900/15 focus:border-accent-500',
  )
}

/**
 * Labelled form control with inline error messaging.
 * Renders an input, select or textarea depending on `as`.
 */
export default function Field({
  label,
  name,
  as = 'input',
  error,
  hint,
  required,
  options = [],
  className,
  ...props
}) {
  const id = useId()
  const errorId = `${id}-error`
  const hintId = `${id}-hint`

  const shared = {
    id,
    name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': cn(error && errorId, hint && hintId) || undefined,
    className: shell(error),
    ...props,
  }

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-brand-800"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-accent-600">
            *
          </span>
        )}
      </label>

      {as === 'select' ? (
        <select {...shared}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : as === 'textarea' ? (
        <textarea rows={4} {...shared} className={cn(shared.className, 'resize-y')} />
      ) : (
        <input {...shared} />
      )}

      {hint && !error && (
        <p id={hintId} className="mt-2 text-xs text-brand-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
