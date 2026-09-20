"use client"

import { loginSchema, LoginPayload } from "@figtree/shared/schemas/auth"
import { formOptions } from "@tanstack/react-form"

export type LoginFormProps = {
  pending?: boolean
  disabled?: boolean
}

export const loginFormOpts = formOptions({
  defaultValues: {
    email: "",
    password: "",
  } satisfies LoginPayload as LoginPayload,
  validators: {
    onSubmit: loginSchema,
  },
})
