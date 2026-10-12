import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@figtree/ui/components/breadcrumb";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@figtree/ui/components/tooltip";

export type PageBreadcrumbProps = {
  backLink?: {
    label?: string;
    accessibilityLabel?: string;
    render?: React.ReactElement;
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  }[];
  title: string;
};

export const PageBreadcrumb = ({ backLink, title }: PageBreadcrumbProps) => {
  return (
    <TooltipProvider>
      <Breadcrumb className="ps-2.5 pe-1">
        <BreadcrumbList>
          {backLink?.map((link, index) => {
            // 1. Scope protection: Derive tooltip props without mutating the original object
            const tooltipProps =
              typeof link.tooltip === "string"
                ? { children: link.tooltip }
                : link.tooltip || {};

            // 2. Unique key resolution: Prefer label, fallback to index
            const key = link.label ?? `breadcrumb-link-${index}`;

            return (
              // 3. The key MUST be on the Fragment, as it is the top-level element returned by map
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
                    <TooltipContent
                      side="bottom"
                      align="center"
                      {...tooltipProps}
                    />
                  </Tooltip>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </React.Fragment>
            );
          })}

          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </TooltipProvider>
  );
};
