import { AuthLayoutWrapper } from "@/components/auth/auth-layout"

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <AuthLayoutWrapper>{children}</AuthLayoutWrapper>
}
