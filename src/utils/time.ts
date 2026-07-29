// Native <input type="time"> gives/takes 24h "HH:MM"; the backend's
// create/reschedule endpoints require "hh:mm AM/PM" strings; GET responses
// return the raw stored 24h time (sometimes with seconds, e.g. "14:30:00").
// These helpers convert between the three representations for forms/tables.

export function to12HourString(hhmm24: string): string {
  const [hoursStr, minutesStr] = hhmm24.split(':')
  const hours = Number(hoursStr)
  const period = hours >= 12 ? 'PM' : 'AM'
  const twelveHour = hours % 12 === 0 ? 12 : hours % 12
  return `${twelveHour}:${(minutesStr ?? '00').padStart(2, '0')} ${period}`
}

export function to24HourInputValue(time: string): string {
  const [hoursStr, minutesStr] = time.split(':')
  return `${hoursStr.padStart(2, '0')}:${(minutesStr ?? '00').padStart(2, '0')}`
}

export function formatTimeForDisplay(time: string): string {
  return to12HourString(to24HourInputValue(time))
}
