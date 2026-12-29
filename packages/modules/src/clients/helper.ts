export const formatPersonName = (p: {
  firstName: string
  lastName: string | null
}): string => [p.firstName, p.lastName].filter(Boolean).join(" ")
