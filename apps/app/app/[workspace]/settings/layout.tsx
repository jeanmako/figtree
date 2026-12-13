import { SaveBarProvider } from "@/modules/settings/hooks/save-bar-context"
import { SaveBar } from "@/modules/settings/components/save-bar"

export default async function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SaveBarProvider>
      <SaveBar />
      {children}
    </SaveBarProvider>
  )
}
