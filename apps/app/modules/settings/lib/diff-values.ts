export function diffValues<T extends Record<string, unknown>>(
  next: T,
  base: T
) {
  const patch: Partial<T> = {}
  for (const key of Object.keys(next) as (keyof T)[]) {
    if (!isSame(next[key], base[key])) patch[key] = next[key]
  }
  return patch
}

// primitives and string arrays (order-insensitive)
function isSame(a: unknown, b: unknown) {
  if (Array.isArray(a) && Array.isArray(b)) {
    const x = [...a].sort()
    const y = [...b].sort()
    return x.length === y.length && x.every((v, i) => v === y[i])
  }
  return Object.is(a, b)
}
