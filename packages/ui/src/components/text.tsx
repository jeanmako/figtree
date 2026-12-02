import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@figtree/ui/lib/utils"

export const textVariants = cva("", {
  variants: {
    variant: {
      headingXs: "text-xs leading-4 font-semibold",
      headingSm: "text-tiny leading-5 font-semibold",
      headingMd: "text-sm leading-5 font-semibold",
      headingLg: "text-xl leading-6 font-semibold",
      headingXl:
        "text-xl leading-6 font-semibold md:text-2xl md:leading-8 md:font-bold",
      heading2xl: "text-2xl leading-8 font-bold md:text-3xl md:leading-9",
      heading3xl: "text-3xl leading-9 font-bold md:text-4xl md:leading-12",

      bodyXs: "text-[11px] leading-3 font-normal",
      bodySm: "text-xs leading-4 font-normal",
      bodyMd: "text-tiny leading-4 font-normal",
      bodyLg: "text-sm leading-5 font-medium",
      bodyXl: "text-base/5.75 font-semibold",
      body2xl: "text-lg leading-6 font-semibold tracking-tight",
    },

    fontWeight: {
      normal: "font-normal",
      regular: "font-regular",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },

    tone: {
      default: "text-foreground",
      inherit: "text-inherit",
      inverse: "text-foreground-inverse",
      quiet: "text-quiet",
      special: "text-super",
      "quiet-on-dark": "text-quiet-inverse",
      destructive: "text-destructive-foreground",
      critical: "text-critical",
      success: "text-success",
      warning: "text-warning",
      link: "text-link",
    },

    alignment: {
      start: "text-left",
      center: "text-center",
      end: "text-right",
      justify: "text-justify",
    },

    truncate: {
      true: "truncate",
      false: "",
    },

    breakWord: {
      true: "break-words",
      false: "",
    },

    textDecorationLine: {
      none: "",
      "line-through": "line-through",
    },

    numeric: {
      true: "tabular-nums",
      false: "",
    },

    visuallyHidden: {
      true: "sr-only",
      false: "",
    },

    block: {
      true: "block",
      false: "",
    },
  },

  defaultVariants: {
    variant: "bodyMd",
    tone: "default",
    truncate: false,
    breakWord: false,
    numeric: false,
    visuallyHidden: false,
    textDecorationLine: "none",
    block: false,
  },
})

type TextOwnProps = VariantProps<typeof textVariants> & {
  className?: string
  children?: React.ReactNode
}

type PolymorphicProps<E extends React.ElementType> = TextOwnProps & {
  as?: E
} & Omit<React.ComponentPropsWithoutRef<E>, keyof TextOwnProps | "as">

const DEFAULT_ELEMENT = "span"

export function Text<E extends React.ElementType = typeof DEFAULT_ELEMENT>({
  as,
  variant,
  fontWeight,
  tone,
  alignment,
  truncate,
  breakWord,
  textDecorationLine,
  numeric,
  visuallyHidden,
  className,
  ...props
}: PolymorphicProps<E>) {
  const Component = as ?? DEFAULT_ELEMENT

  return (
    <Component
      className={cn(
        textVariants({
          variant,
          fontWeight,
          tone,
          alignment,
          truncate,
          breakWord,
          textDecorationLine,
          numeric,
          visuallyHidden,
          block: Boolean(alignment || truncate),
        }),
        className
      )}
      {...props}
    />
  )
}
