import { useEffect, useId, useRef, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { addYears, format, startOfToday } from 'date-fns'
import 'react-day-picker/style.css'

interface Props {
  name: string
  label: string
  optional?: boolean
}

/**
 * Apple-style date picker: a field-shaped button that opens a calendar popover
 * (react-day-picker). Past dates are disabled. The chosen date is submitted via
 * a hidden input in a human-readable form.
 */
export function DateField({ name, label, optional }: Props) {
  const [date, setDate] = useState<Date | undefined>()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const id = useId()
  const today = startOfToday()

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="field datefield" ref={wrap}>
      <span className="field__label" id={`${id}-label`}>
        {label} {optional && <span className="optional">(optional)</span>}
      </span>
      <button
        ref={trigger}
        type="button"
        className={`datefield__trigger${date ? '' : ' is-empty'}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => setOpen((o) => !o)}
      >
        <span id={`${id}-value`}>{date ? format(date, 'EEE, d MMM yyyy') : 'Choose a date'}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
          <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
        </svg>
      </button>
      <input type="hidden" name={name} value={date ? format(date, 'EEEE, d MMMM yyyy') : ''} />

      {open && (
        <div className="datefield__popover" role="dialog" aria-label={`${label} calendar`}>
          <DayPicker
            mode="single"
            selected={date}
            onSelect={(d) => {
              setDate(d)
              if (d) {
                setOpen(false)
                trigger.current?.focus()
              }
            }}
            defaultMonth={date ?? today}
            startMonth={today}
            endMonth={addYears(today, 2)}
            disabled={{ before: today }}
            weekStartsOn={1}
            showOutsideDays
            autoFocus
          />
          <div className="datefield__footer">
            <button
              type="button"
              className="datefield__action"
              onClick={() => {
                setDate(undefined)
                setOpen(false)
                trigger.current?.focus()
              }}
            >
              Clear
            </button>
            <button
              type="button"
              className="datefield__action"
              onClick={() => {
                setDate(today)
                setOpen(false)
                trigger.current?.focus()
              }}
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
