// for ILIKE searches so "%" and "_" are literal
export const escapeLike = (value: string) => value.replace(/[\\%_]/g, "\\$&")
