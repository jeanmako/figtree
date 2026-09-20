import { Metadata } from "next"
import { LoginProvider } from "@/modules/auth/login/components/login-context"
import { LoginPageClient } from "@/modules/auth/login/page-client"
import { constructMetadata } from "@figtree/utils/functions/construct-metadata"
import { clientEnv } from "@figtree/shared/env/client"

export const metadata: Metadata = constructMetadata({
  title: `Log in to your ${clientEnv.NEXT_PUBLIC_APP_NAME} account`,
  canonicalUrl: `${clientEnv.NEXT_PUBLIC_APP_URL}/login`,
})

const LoginPage = () => {
  return (
    <LoginProvider initialValues={{ email: "", password: "" }}>
      <div className="flex w-full flex-1 flex-col items-center justify-center">
        <LoginPageClient />
      </div>
    </LoginProvider>
  )
}

export default LoginPage
