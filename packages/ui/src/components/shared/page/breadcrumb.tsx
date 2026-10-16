import React from "react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@figtree/ui/components/breadcrumb"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@figtree/ui/components/tooltip"
import { cn } from "@figtree/ui/lib/utils"

export type PageBreadcrumbProps = React.ComponentProps<typeof Breadcrumb> & {
  backLink?: {
    label?: string
    accessibilityLabel?: string
    render?: React.ReactElement
    tooltip?: string | React.ComponentProps<typeof TooltipContent>
  }[]
}

export const PageBreadcrumb = ({
  backLink,
  className,
  ...props
}: PageBreadcrumbProps) => {
  if (!backLink?.length) return null

  return (
    <TooltipProvider>
      <Breadcrumb className={cn(className)} {...props}>
        <BreadcrumbList>
          {backLink.map((link, index) => {
            // Derive tooltip props without mutating the original object
            const tooltipProps =
              typeof link.tooltip === "string"
                ? { children: link.tooltip }
                : link.tooltip || {}

            // Prefer label, fall back to index
            const key = link.label ?? `breadcrumb-link-${index}`

            return (
              // The key must be on the Fragment: it is the top-level element
              // returned by map
              <React.Fragment key={key}>
                <BreadcrumbItem>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <BreadcrumbLink
                          render={link.render}
                          aria-label={link.accessibilityLabel}
                        >
                          {link.label}
                        </BreadcrumbLink>
                      }
                    />
                    {link.tooltip && (
                      <TooltipContent
                        side="bottom"
                        align="center"
                        {...tooltipProps}
                      />
                    )}
                  </Tooltip>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="my-auto" />
              </React.Fragment>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </TooltipProvider>
  )
}
