"use client"

import * as React from "react"
import { Text } from "@figtree/ui/components/text"
import { Button } from "@figtree/ui/components/button"
import { Icons } from "@figtree/ui/components/icons"
import { cn } from "@figtree/ui/lib/utils"

export interface EmptyStateAction {
  label: string
  onClick?: () => void
  href?: string
}

function IconBadge({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="flex items-start [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-24">
      {icon}
    </div>
  )
}

function ActionButton({
  action,
  variant,
}: {
  action: EmptyStateAction
  variant: "default" | "outline"
}) {
  return (
    <Button
      variant={variant}
      onClick={action.onClick}
      render={action.href ? <a href={action.href} /> : undefined}
    >
      {action.label}
    </Button>
  )
}

function ActionsAndFooter({
  action,
  secondaryAction,
  footerContent,
}: {
  action?: EmptyStateAction
  secondaryAction?: EmptyStateAction
  footerContent?: React.ReactNode
}) {
  return (
    <>
      {(action || secondaryAction) && (
        <div className="flex items-center justify-start gap-2">
          {secondaryAction && (
            <ActionButton action={secondaryAction} variant="outline" />
          )}
          {action && <ActionButton action={action} variant="default" />}
        </div>
      )}
      {footerContent && (
        <Text
          as="div"
          tone="quiet"
          variant="bodySm"
          alignment="center"
          className="mt-4"
        >
          {footerContent}
        </Text>
      )}
    </>
  )
}

export interface EmptyStateProps {
  icon?: React.ReactNode
  heading?: string
  children?: React.ReactNode
  action?: EmptyStateAction
  secondaryAction?: EmptyStateAction
  footerContent?: React.ReactNode
  className?: string
}

export function EmptyState({
  icon,
  heading,
  children,
  action,
  secondaryAction,
  footerContent,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex size-full flex-col items-center justify-center",
        className
      )}
    >
      <div className="flex max-w-85 flex-col justify-start">
        <div className={cn("flex flex-col gap-6")}>
          {icon && <IconBadge icon={icon} />}
          <div className="flex flex-col gap-2">
            {heading && (
              <Text
                as="span"
                variant="bodyXl"
                alignment="start"
                className="text-tertiary-foreground"
              >
                {heading}
              </Text>
            )}
            {children && (
              <Text
                as="span"
                fontWeight="regular"
                variant="bodyMd"
                alignment="start"
                tone="quiet"
                className="leading-[1.4]"
              >
                {children}
              </Text>
            )}
          </div>
          <ActionsAndFooter
            action={action}
            secondaryAction={secondaryAction}
            footerContent={footerContent}
          />
        </div>
      </div>
    </div>
  )
}

export interface NoResultsProps {
  title: string
  description?: string
  icon?: React.ReactNode
  action?: EmptyStateAction
  secondaryAction?: EmptyStateAction
  footerContent?: React.ReactNode
  className?: string
}

export function NoResults({
  title,
  description,
  icon = <Icons.search className="size-5" />,
  action,
  secondaryAction,
  footerContent,
  className,
}: NoResultsProps) {
  return (
    <div className={cn("flex max-w-85 flex-col", className)}>
      <IconBadge icon={icon} />
      <Text as="p" variant="headingMd" alignment="center">
        {title}
      </Text>
      {description && (
        <Text
          as="span"
          tone="quiet"
          variant="bodySm"
          alignment="center"
          className="mt-1.5 max-w-100"
        >
          {description}
        </Text>
      )}
      <ActionsAndFooter
        action={action}
        secondaryAction={secondaryAction}
        footerContent={footerContent}
      />
    </div>
  )
}
