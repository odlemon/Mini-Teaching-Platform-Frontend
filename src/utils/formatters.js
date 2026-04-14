export const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2
})

export function formatMoney(amount) {
  return currencyFormatter.format(Number(amount || 0))
}

const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit'
})

export function formatDateTime(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '-'
  return dateTimeFormatter.format(d)
}

export function formatInstructorName(course, viewerUserId) {
  const name = course?.instructorName?.trim()
  if (name) return name
  if (viewerUserId && course?.instructorId === viewerUserId) return 'You'
  return '—'
}
