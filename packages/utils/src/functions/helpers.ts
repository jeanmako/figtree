export function getInitials(name?: string): string {
  const words = name?.trim().split(/\s+/).filter(Boolean) ?? []

  if (words.length === 0) return ""

  if (words.length === 1) {
    const word = words[0] ?? ""
    return word.length === 1
      ? word.toUpperCase()
      : (word.charAt(0) + word.charAt(word.length - 1)).toUpperCase()
  }

  const first = words[0] ?? ""
  const last = words[words.length - 1] ?? ""
  return (first.charAt(0) + last.charAt(0)).toUpperCase()
}
