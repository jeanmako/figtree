import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@figtree/ui/lib/utils";

export interface LayoutProps {
  children?: React.ReactNode;
  /** Auto-wraps children in a single default Section, for the common case of one section per Layout. */
  sectioned?: boolean;
  className?: string;
}

export function Layout({ children, sectioned, className }: LayoutProps) {
  const content = sectioned ? (
    <LayoutSection>{children}</LayoutSection>
  ) : (
    children
  );
  return (
    <div
      className={cn("flex flex-wrap items-start gap-4 mt-4 w-full", className)}
    >
      {content}
    </div>
  );
}

const sectionVariants = cva("min-w-0", {
  variants: {
    variant: {
      default: "flex-[2_2_30rem]",
      fullWidth: "basis-full",
      half: "basis-[50%] grow-0",
      third: "basis-[30%] grow-0",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface SectionProps extends VariantProps<typeof sectionVariants> {
  children?: React.ReactNode;
  className?: string;
}

export function LayoutSection({ children, variant, className }: SectionProps) {
  return (
    <div
      data-slot="layout-section"
      className={cn(sectionVariants({ variant }), className)}
    >
      {children}
    </div>
  );
}
