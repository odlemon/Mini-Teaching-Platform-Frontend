export function joinDisplayName(firstName, lastName) {
  const a = typeof firstName === 'string' ? firstName.trim() : ''
  const b = typeof lastName === 'string' ? lastName.trim() : ''
  return [a, b].filter(Boolean).join(' ')
}

export function resolveUserDisplayName(user) {
  if (!user) return 'Account'
  const dn = user.displayName
  if (typeof dn === 'string' && dn.trim()) return dn.trim()
  const joined = joinDisplayName(user.firstName, user.lastName)
  if (joined) return joined
  if (user.email) return user.email.split('@')[0]
  return 'Account'
}

export function userInitials(user) {
  if (!user) return 'A'
  const fn = typeof user.firstName === 'string' ? user.firstName.trim() : ''
  const ln = typeof user.lastName === 'string' ? user.lastName.trim() : ''
  if (fn && ln) return `${fn[0]}${ln[0]}`.toUpperCase()
  const label = resolveUserDisplayName(user)
  if (label && label !== 'Account') {
    const parts = label.split(/\s+/).filter(Boolean)
    if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    return label.slice(0, 2).toUpperCase()
  }
  if (user.email) return user.email.slice(0, 2).toUpperCase()
  return 'A'
}
