import { z } from "zod"
import {
  changeCurrencyInputSchema,
  addressSchema,
} from "@figtree/modules/workspace/validators"

export function makeChangeCurrencyFormSchema(current: string) {
  return changeCurrencyInputSchema
    .extend({
      // checkbox: a boolean while editing, must be true to submit
      acknowledged: z
        .boolean()
        .refine((v) => v, "Confirm that you understand the risk"),
    })
    .refine((v) => v.currencyCode !== current, {
      path: ["currencyCode"],
      message: "Choose a different currency",
    })
}

export const addressFormSchema = addressSchema
  .extend({
    sameAsLegal: z.boolean(),
  })
  .superRefine((v, ctx) => {
    if (v.sameAsLegal) return
    const required = [
      ["address1", "Enter a street address"],
      ["city", "Enter a city"],
      ["postalCode", "Enter a postal code"],
      ["countryCode", "Select a country or region"],
    ] as const
    for (const [key, message] of required) {
      if (!v[key]) ctx.addIssue({ code: "custom", path: [key], message })
    }
  })

export type ChangeCurrencyFormValues = z.input<
  ReturnType<typeof makeChangeCurrencyFormSchema>
>
