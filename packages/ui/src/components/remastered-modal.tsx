"use client"

import React from "react"
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogPanel,
  DialogPopup,
  DialogHeader,
  DialogTitle,
} from "@figtree/ui/components/dialog"

import { Icons } from "@figtree/ui/components/icons"
import { Button } from "@figtree/ui/components/button"
import { cn } from "@figtree/ui/lib/utils"
import { toastManager } from "@figtree/ui/components/toast"

type Props = {
  icon?: React.ReactNode
  title: string
  triggerContent?: React.ReactNode
  actionLabel: string
  actionFormId?: string
  action?: () => Promise<{ error: boolean; message?: string }>
  children: React.ReactNode
  open: boolean
  onOpenChange: (open: boolean) => void
  className?: string
}

export const RemasteredModal = ({
  icon,
  title,
  actionLabel,
  actionFormId,
  action,
  open,
  onOpenChange,
  className,
  children,
}: Props) => {
  const handleAction = async () => {
    if (!action) return
    const data = await action()
    if (data.error) {
      toastManager.add({
        description: data.message ?? "Error",
        title: "Something went wrong.",
        type: "error",
      })
    } else {
      onOpenChange(false)
    }
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPopup
        className="max-h-[75vh] min-w-150 rounded-[12px] bg-background sm:max-w-max"
        showCloseButton={false}
      >
        <DialogHeader className="flex-row items-center text-super [&_svg:not([class*='size-'])]:size-4.5">
          {icon && icon}
          <DialogTitle>{title}</DialogTitle>
          <div className="flex flex-1 flex-row items-center justify-end gap-x-6">
            <DialogClose
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="[:hover,[data-pressed]]:bg-sidebar-primary"
                />
              }
            >
              <Icons.x className="size-4 text-quiet" />
            </DialogClose>
          </div>
        </DialogHeader>
        <DialogPanel className="flex size-full flex-col px-0 pb-0 in-[[data-slot=dialog-popup]:not(:has([data-slot=dialog-header]))]:pt-0">
          <div className="flex flex-col items-stretch justify-start gap-4 px-4 pt-4 pb-6">
            {children}
          </div>
        </DialogPanel>
        <DialogFooter className="sticky z-10 bg-background">
          {/* <DialogClose render={<Button variant="ghost" size="sm" />}>
                  Cancel
                </DialogClose> */}
          <Button type="submit" form={actionFormId} onClick={handleAction}>
            {actionLabel}
          </Button>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  )
}
