"use client"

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

type Props = {
  icon?: React.ReactNode
  title: string
  disabled?: boolean
  children: React.ReactNode
  open: boolean
  onOpenChange: (open: boolean) => void
  className?: string
  footer?: React.ReactNode // Better to handle form submissing right inside the component instead of relying on the form iD
}

export const RemasteredModal = ({
  icon,
  title,
  disabled = false,
  open,
  onOpenChange,
  className,
  children,
  footer,
}: Props) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPopup
        className={cn(
          "max-h-[75vh] min-w-140 bg-background sm:max-w-5xl",
          className
        )}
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
                  size="icon-sm"
                  className="[:hover,[data-pressed]]:bg-sidebar-primary"
                  disabled={disabled}
                />
              }
            >
              <Icons.x className="size-4.5 text-quiet" />
            </DialogClose>
          </div>
        </DialogHeader>
        <DialogPanel className="flex size-full flex-col items-stretch justify-start gap-4">
          {children}
        </DialogPanel>
        {footer && (
          <DialogFooter className="sticky z-10 bg-background">
            {footer}
          </DialogFooter>
        )}
      </DialogPopup>
    </Dialog>
  )
}
