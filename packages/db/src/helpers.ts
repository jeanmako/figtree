import * as t from "drizzle-orm/pg-core"
import { customAlphabet } from "nanoid"

export const timestampColumn = (name: string) =>
  t.timestamp(name, { mode: "date", withTimezone: true })

type NumericConfig = {
  precision?: number
  scale?: number
}

export const numericCasted = t.customType<{
  data: number
  driverData: string
  config: NumericConfig
}>({
  dataType: (config) => {
    if (config?.precision && config?.scale) {
      return `numeric(${config.precision}, ${config.scale})`
    }
    return "numeric"
  },
  fromDriver: (value: string) => Number.parseFloat(value),
  toDriver: (value: number) => value.toString(),
})

const generate = customAlphabet(
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  14 // 14 chars + 4 char prefix = 18 chars total
)

export const IdPrefixes = {
  // Auth & Identity
  user: "usr_",
  organization: "org_",
  workspace: "ws_",
  businessEntity: "be_",
  session: "ses_",
  account: "acc_",
  twoFactor: "2fa_",
  verification: "ver_",
  member: "mem_",
  invitation: "invi_",
  organizationRole: "orgrole_",

  // Core Domain
  business: "biz_",
  package: "pkg_",
  engagement: "eng_",
  milestone: "ms_",
  requirement: "req_",
  policy: "pol_",

  // Financials
  invoice: "inv_",
  payment: "pay_",
  changeOrder: "co_",

  // Support
  person: "per_",
  client: "cli_",
  contact: "con_",
  service: "svc_",
  addon: "adn_",
  loginAttempt: "lat_", // For the lockout table we just built!
} as const

export type Prefix = (typeof IdPrefixes)[keyof typeof IdPrefixes]

export function createId(prefix: Prefix) {
  return `${prefix}${generate()}`
}

const ID_LENGTH = 25

export function idColumn(prefix: Prefix) {
  return t
    .varchar("id", { length: ID_LENGTH })
    .primaryKey()
    .$defaultFn(() => createId(prefix))
}

export function foreignKeyColumn(columnName: string, length: number = 255) {
  return t.varchar(columnName, { length })
}
