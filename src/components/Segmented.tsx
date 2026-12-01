import { useId } from 'react'
import { motion } from 'motion/react'

interface Props<T extends string> {
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  label: string
}

/** Apple-style segmented control whose selection thumb glides between options. */
export function Segmented<T extends string>({ options, value, onChange, label }: Props<T>) {
  const id = useId()
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" className="segment" aria-pressed={o === value} onClick={() => onChange(o)}>
          {o === value && (
            <motion.span
              layoutId={`thumb-${id}`}
              className="segment__thumb"
              transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
              aria-hidden="true"
            />
          )}
          <span className="segment__label">{o}</span>
        </button>
      ))}
    </div>
  )
}
