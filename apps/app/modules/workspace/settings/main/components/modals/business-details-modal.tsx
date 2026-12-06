import { DialogClose } from "@figtree/ui/components/dialog"
import { RemasteredModal } from "@figtree/ui/components/remastered-modal"
import { useSettingsModal } from "@/modules/settings/hooks/create-modal-param"
import { Button } from "@figtree/ui/components/button"

type Props = {}

export const BusinessDetailsModal = (props: Props) => {
  const { key, close } = useSettingsModal()
  return (
    <RemasteredModal
      title="Edit business details"
      className="w-2xl"
      open={key === "biz_details"}
      onOpenChange={(open) => {
        if (!open) close()
      }}
      footer={
        <>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button
          // type="submit"
          // form={form.formId}
          // disabled={!changed || !acknowledged || submitting}
          >
            Save
          </Button>
        </>
      }
    >
      <div>Whatever this is</div>
    </RemasteredModal>
  )
}
