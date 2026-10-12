"use client";

import * as React from "react";
import { cn } from "@figtree/ui/lib/utils";
import { PageHeader, type PageHeaderProps } from "./page-header";
import { ScrollArea } from "@figtree/ui/components/scroll-area";

export interface PageProps extends PageHeaderProps {
  children: React.ReactNode;
  /** Removes the max-width constraint entirely. */
  fullWidth?: boolean;
  /** Uses a narrower max-width, for single-column layouts. */
  narrowWidth?: boolean;
  mediumWidth?: boolean;
  withSpace?: boolean;
  className?: string;
}

export function Page({
  children,
  fullWidth,
  narrowWidth,
  mediumWidth,
  withSpace,
  className,
  ...headerProps
}: PageProps) {
  return (
    <div className={cn("w-full")}>
      <PageHeader {...headerProps} />
      <div
        className={cn("relative h-[calc(100%-44px)] grow flex items-stretch")}
      >
        <ScrollArea>
          <div
            className={cn(
              "w-full flex flex-col h-full mx-auto",
              withSpace && "py-4",
              !fullWidth &&
                (narrowWidth
                  ? "max-w-2xl"
                  : mediumWidth
                    ? "max-w-220"
                    : "max-w-none"),
              className,
            )}
          >
            {children}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
