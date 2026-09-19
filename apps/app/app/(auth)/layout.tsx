import AuthGraininetBg from "@/components/auth/auth-grainient-bg"

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="flex h-full flex-1">
        <main className="flex flex-1 shrink-0 flex-col items-center px-5 pt-10 pb-6 shadow-lg">
          {children}
        </main>
        <AuthGraininetBg />
      </div>
    </div>
  )
}
