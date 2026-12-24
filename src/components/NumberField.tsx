import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { formatNumberEdit, groupNumberText, type NumberSelection } from '../groupedNumber'

type NumberFieldProps = {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  prefix?: string
  suffix?: string
  hint?: string
  /** When true, hide the value behind a fixed mask (presentation mode). */
  masked?: boolean
}

const MASK_DISPLAY = '••••••'

function toDraft(value: number, grouped: boolean): string {
  if (!Number.isFinite(value)) return ''
  return grouped ? groupNumberText(String(value)) : String(value)
}

function parseNumber(raw: string): number | null {
  const cleaned = raw.replace(/,/g, '').trim()
  if (cleaned === '' || cleaned === '-' || cleaned === '.' || cleaned === '-.') return null
  const next = Number(cleaned)
  return Number.isFinite(next) ? next : null
}

export function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  hint,
  masked = false,
}: NumberFieldProps) {
  const grouped = prefix === '$'
  const focused = useRef(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const beforeEdit = useRef<NumberSelection | null>(null)
  const [edit, setEdit] = useState<{ text: string; selection?: NumberSelection }>(() => ({ text: toDraft(value, grouped) }))
  const draft = edit.text

  useEffect(() => {
    if (!focused.current) {
      setEdit({ text: toDraft(value, grouped) })
    }
  }, [value, grouped])

  useEffect(() => {
    const input = inputRef.current
    if (!input || !grouped) return
    function captureSelection() {
      beforeEdit.current = { start: input!.selectionStart ?? 0, end: input!.selectionEnd ?? 0 }
    }
    input.addEventListener('beforeinput', captureSelection)
    return () => input.removeEventListener('beforeinput', captureSelection)
  }, [grouped, masked])

  useLayoutEffect(() => {
    if (edit.selection && focused.current) {
      inputRef.current?.setSelectionRange(edit.selection.start, edit.selection.end)
    }
  }, [edit])

  function commitDraft(raw: string) {
    const next = parseNumber(raw)
    if (next === null) return
    onChange(next)
  }

  return (
    <fieldset className="fieldset min-w-0">
      <legend className="fieldset-legend">{label}</legend>
      <label className="input w-full min-w-0">
        {prefix ? <span className="label">{prefix}</span> : null}
        {masked ? (
          <input
            type="text"
            autoComplete="off"
            className="grow tracking-widest text-base-content/50"
            value={MASK_DISPLAY}
            readOnly
            aria-label={`${label} (hidden in presentation mode)`}
          />
        ) : (
          <input
            ref={inputRef}
            type={grouped ? 'text' : 'number'}
            inputMode={grouped ? 'decimal' : undefined}
            autoComplete="off"
            className="grow"
            min={grouped ? undefined : min}
            max={grouped ? undefined : max}
            step={grouped ? undefined : step}
            value={draft}
            onFocus={() => {
              focused.current = true
            }}
            onBlur={() => {
              focused.current = false
              const next = parseNumber(draft)
              if (next === null) {
                setEdit({ text: toDraft(value, grouped) })
                return
              }
              setEdit({ text: toDraft(next, grouped) })
            }}
            onChange={(event) => {
              let raw = event.target.value
              if (!grouped) {
                setEdit({ text: raw })
                commitDraft(raw)
                return
              }
              let start = event.target.selectionStart ?? raw.length
              let end = event.target.selectionEnd ?? start
              const previousSelection = beforeEdit.current
              beforeEdit.current = null
              const inputType = (event.nativeEvent as InputEvent).inputType
              // A separator is presentation only. Deleting it must remove the adjacent
              // digit rather than immediately putting the comma back in the same place.
              if (previousSelection && previousSelection.start === previousSelection.end &&
                  raw !== draft && raw.replace(/,/g, '') === draft.replace(/,/g, '')) {
                if (inputType === 'deleteContentBackward' && start > 0) {
                  raw = raw.slice(0, start - 1) + raw.slice(start)
                  start -= 1
                  end = start
                } else if (inputType === 'deleteContentForward' && start < raw.length) {
                  raw = raw.slice(0, start) + raw.slice(start + 1)
                  end = start
                }
              }
              const next = formatNumberEdit(raw, { start, end })
              setEdit(next)
              commitDraft(next.text)
            }}
          />
        )}
        {suffix ? <span className="label">{suffix}</span> : null}
      </label>
      {hint && !masked ? <p className="label whitespace-normal">{hint}</p> : null}
    </fieldset>
  )
}
