export function resolvePostAuthRedirect(query, userType) {
  const raw = query?.redirect
  if (typeof raw === 'string' && raw.startsWith('/') && !raw.startsWith('//') && !raw.includes('://')) {
    return raw
  }
  return userType === 'student' ? '/student/courses' : '/instructor/courses'
}
