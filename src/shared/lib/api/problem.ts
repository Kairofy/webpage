export type ApiProblem = {
  type: string
  title?: string
  status?: number
  detail?: string
  instance?: string
}

type JsonObject = Record<string, unknown>

function isJsonObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function readString(record: JsonObject, key: string): string | undefined {
  const value = record[key]
  return typeof value === "string" ? value : undefined
}

function readStatus(record: JsonObject): number | undefined {
  const value = record.status
  return typeof value === "number" && Number.isInteger(value) ? value : undefined
}

function readProblem(record: JsonObject): ApiProblem | null {
  const type = readString(record, "type")
  const title = readString(record, "title")
  const status = readStatus(record)
  const detail = readString(record, "detail")
  const instance = readString(record, "instance")

  const hasStandardMember =
    type !== undefined ||
    title !== undefined ||
    status !== undefined ||
    detail !== undefined ||
    instance !== undefined

  if (!hasStandardMember) return null

  return {
    type: type ?? "about:blank",
    ...(title !== undefined ? { title } : {}),
    ...(status !== undefined ? { status } : {}),
    ...(detail !== undefined ? { detail } : {}),
    ...(instance !== undefined ? { instance } : {}),
  }
}

export function parseProblem(body: string): ApiProblem | null {
  if (!body) return null

  let value: unknown
  try {
    value = JSON.parse(body)
  } catch {
    return null
  }

  if (!isJsonObject(value)) return null

  return readProblem(value)
}
