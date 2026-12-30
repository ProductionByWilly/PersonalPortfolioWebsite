export const limits = { name: 100, email: 200, message: 1000 }

export type Message = { name: string; email: string; message: string }

/** Returns the trimmed message, or null if anything is missing, too long, or not an email address. */
export function readMessage(input: unknown): Message | null {
  if (typeof input !== "object" || input === null) return null
  const fields = input as Record<string, unknown>
  const read = (key: keyof Message) => (typeof fields[key] === "string" ? fields[key].trim() : "")
  const result = { name: read("name").replace(/\s+/g, " "), email: read("email"), message: read("message") }

  const complete = (Object.keys(limits) as (keyof Message)[]).every(
    (key) => result[key].length > 0 && result[key].length <= limits[key],
  )
  return complete && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(result.email) ? result : null
}
