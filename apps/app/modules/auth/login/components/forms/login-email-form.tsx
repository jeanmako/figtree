"use client"

import { Button } from "@figtree/ui/components/button"
import { loginSchema } from "@figtree/shared/schemas/auth"
import { withForm } from "@figtree/ui/hooks/form-hook"
import Link from "next/link"
import { Text } from "@figtree/ui/components/text"
import { loginFormOpts, LoginFormProps } from "./shared-form"

export const LoginEmailForm = withForm({
  ...loginFormOpts,
  formId: "user-login-form",
  props: {
    pending: false,
  } as LoginFormProps,
  render: ({ form, pending, disabled }) => {
    return (
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
          autoFocus={false}
        >
          <div className="flex flex-col items-start gap-y-2.5">
            <form.AppField name="email">
              {(field) => (
                <field.Input size="lg" label="Email" disabled={pending} />
              )}
            </form.AppField>

            <form.Subscribe
              selector={(state) => ({
                email: state.values.email,
              })}
            >
              {({ email }) => {
                const isEmailValid =
                  loginSchema.shape.email.safeParse(email).success

                return (
                  <form.AppField name="password">
                    {(field) => (
                      <field.Password
                        size="lg"
                        label="Password"
                        disabled={pending}
                        description={
                          isEmailValid ? (
                            <Link
                              href={`/forgot-password?email=${encodeURIComponent(email)}`}
                            >
                              Forgot password?
                            </Link>
                          ) : (
                            <Text
                              variant="headingXs"
                              tone="quiet"
                              className="opacity-60"
                            >
                              Forgot password?
                            </Text>
                          )
                        }
                      />
                    )}
                  </form.AppField>
                )
              }}
            </form.Subscribe>
          </div>

          <form.Subscribe selector={(state) => state.values.password}>
            {(password) => (
              <Button
                type="submit"
                size="2xl"
                className="mt-4 w-full"
                disabled={disabled}
              >
                {`Continue with ${password ? "password" : "email"}`}
              </Button>
            )}
          </form.Subscribe>
        </form>
      </div>
    )
  },
})
