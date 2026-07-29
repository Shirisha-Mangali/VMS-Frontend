// Client-side mirrors of VMS-Backend/src/modules/invitations/invitation.validator.js's
// validateDateAndTime rules. These are UX sugar only — the server remains the
// source of truth, and every submit handler must still surface the server's
// actual error message even when client validation passed.

function parseIsoDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function parseTimeToMinutes(time12h: string): number | null {
  const match = time12h
    .trim()
    .toUpperCase()
    .match(/^(0?[1-9]|1[0-2]):([0-5]\d)\s?(AM|PM)$/)
  if (!match) return null

  const [, hoursRaw, minutesRaw, period] = match
  let hours = Number(hoursRaw)
  const minutes = Number(minutesRaw)
  if (period === 'PM' && hours !== 12) hours += 12
  if (period === 'AM' && hours === 12) hours = 0
  return hours * 60 + minutes
}

export function isValid12HourTime(time12h: string): boolean {
  return parseTimeToMinutes(time12h) !== null
}

export function isDateNotInPast(dateStr: string): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const visitDate = parseIsoDate(dateStr)
  visitDate.setHours(0, 0, 0, 0)
  return visitDate.getTime() >= today.getTime()
}

export function isTimeToAfterTimeFrom(from12h: string, to12h: string): boolean {
  const fromMinutes = parseTimeToMinutes(from12h)
  const toMinutes = parseTimeToMinutes(to12h)
  if (fromMinutes === null || toMinutes === null) return false
  return fromMinutes < toMinutes
}

// Mirrors the backend's "same-day visits must start in the future" rule.
// Returns true (passes) for any non-today date — the rule only applies today.
export function isFutureTimeIfToday(dateStr: string, from12h: string): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const visitDate = parseIsoDate(dateStr)
  visitDate.setHours(0, 0, 0, 0)

  if (visitDate.getTime() !== today.getTime()) return true

  const fromMinutes = parseTimeToMinutes(from12h)
  if (fromMinutes === null) return false

  const now = new Date()
  const currentMinutes = now.getHours() * 60 + now.getMinutes()
  return fromMinutes > currentMinutes
}

export function isValidOtp(otp: string): boolean {
  return /^\d{6}$/.test(otp)
}
