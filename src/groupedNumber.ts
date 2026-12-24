/** Format the editable string without converting it to a number (which loses decimals and zeros). */
export function groupNumberText(raw: string): string {
  const value = raw.replace(/,/g, '')
  const sign = value.startsWith('-') ? '-' : ''
  const body = sign ? value.slice(1) : value
  const [integer, ...fraction] = body.split('.')
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${sign}${grouped}${fraction.length ? `.${fraction.join('')}` : ''}`
}

export interface NumberSelection {
  start: number
  end: number
}

/** Map a selection by all editable characters, including the decimal point and sign. */
export function formatNumberEdit(raw: string, selection: NumberSelection) {
  let clean = ''
  let start = 0
  let end = 0
  for (let index = 0; index < raw.length; index += 1) {
    const char = raw[index]
    if (/\d/.test(char) || (char === '-' && clean === '') || (char === '.' && !clean.includes('.'))) {
      clean += char
      if (index < selection.start) start += 1
      if (index < selection.end) end += 1
    }
  }
  const text = groupNumberText(clean)
  function position(count: number, original: number) {
    let seen = 0
    let index = 0
    while (index < text.length && seen < count) {
      if (text[index] !== ',') seen += 1
      index += 1
    }
    // Keep the cursor on the same side of a separator when it survives the edit.
    if (raw[original - 1] === ',' && text[index] === ',') index += 1
    return index
  }
  return { text, selection: { start: position(start, selection.start), end: position(end, selection.end) } }
}
