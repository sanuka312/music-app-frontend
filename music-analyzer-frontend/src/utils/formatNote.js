export function formatNote(note) {
  if (!note) {
    return 'N/A'
  }

  return String(note).toUpperCase()
}
