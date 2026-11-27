"use client"

import { Icons } from "@figtree/ui/components/icons"
import { RemasteredModal } from "@figtree/ui/components/remastered-modal"

import { useSettingsModals } from "@/modules/workspace/settings/main/hooks/use-settings-modals"

export function WorkspaceProfileModal() {
  const popup = useSettingsModals()

  return (
    <RemasteredModal
      title="Edit workspace profile"
      icon={<Icons.briefcase />}
      actionLabel="Create service"
      //   actionFormId={formId}
      open={popup.key === "profile"}
      onOpenChange={(open) => {
        if (!open) popup.close()
      }}
    >
      <div>Whatever</div>
    </RemasteredModal>
  )
}
