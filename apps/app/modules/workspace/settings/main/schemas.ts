import { z } from "zod"
import { changeCurrencyInputSchema } from "@figtree/modules/workspace/validators"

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

export type ChangeCurrencyFormValues = z.input<
  ReturnType<typeof makeChangeCurrencyFormSchema>
>
