"use client"

import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import type React from "react"
import { cn } from "@figtree/ui/lib/utils"
import { Text, textVariants } from "@figtree/ui/components/text"

export function Card({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "relative flex flex-col rounded-[12px] bg-background text-foreground shadow-100 not-dark:bg-clip-padding",
      "before:pointer-events-none before:absolute before:inset-0 before:z-2 before:rounded-[12px] before:shadow-box before:content-['']",
      className
    ),
    "data-slot": "card",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardFrame({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "relative flex flex-col rounded-xl bg-surface text-foreground shadow-100 not-dark:bg-clip-padding",
      "before:pointer-events-none before:absolute before:inset-0 before:z-2 before:rounded-[12px] before:shadow-box before:content-['']",
      "*:data-[slot=card]:shadow-none *:not-first:data-[slot=card]:border-t *:data-[slot=card]:before:hidden *:first:data-[slot=card]:border-b",
      className
    ),
    "data-slot": "card-frame",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardFrameHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "relative flex grid auto-rows-min grid-rows-[auto_auto] flex-col items-start gap-x-4 px-6 py-4 has-data-[slot=card-frame-action]:grid-cols-[1fr_auto]",
      className
    ),
    "data-slot": "card-frame-header",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardFrameTitle({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn("self-center text-sm font-semibold", className),
    "data-slot": "card-frame-title",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardFrameDescription({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn("text-muted-foreground self-center text-sm", className),
    "data-slot": "card-frame-description",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardFrameAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "col-start-2 inline-flex self-center justify-self-end nth-3:row-span-2 nth-3:row-start-1",
      className
    ),
    "data-slot": "card-frame-action",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardFrameFooter({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "px-4 py-3",
      textVariants({
        variant: "headingSm",
        tone: "quiet",
        fontWeight: "regular",
      }),
      className
    ),
    "data-slot": "card-frame-footer",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "flex flex-row items-center justify-between gap-2 px-4 pt-4",
      className
    ),
    "data-slot": "card-header",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardTitle({
  className,
  variant = "headingSm",
  ...props
}: useRender.ComponentProps<"span"> & {
  variant?: "headingSm" | "headingMd"
}): React.ReactElement {
  const defaultProps = {
    className: cn("flex grow items-center", className),
    "data-slot": "card-title",
  }

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(defaultProps, props),
    render: <Text as="h2" fontWeight="semibold" variant={variant} />,
  })
}

export function CardDescription({
  className,
  render,
  tone = "quiet",
  ...props
}: useRender.ComponentProps<"span"> & {
  tone?: "quiet" | "special"
}): React.ReactElement {
  const defaultProps = {
    className: cn(className),
    "data-slot": "card-description",
  }

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(defaultProps, props),
    render: (
      <Text
        as="p"
        fontWeight="regular"
        tone={tone}
        variant="headingSm"
        className={cn(className)}
      />
    ),
  })
}

export function CardAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "col-start-2 row-span-2 row-start-1 inline-flex self-start justify-self-end",
      className
    ),
    "data-slot": "card-action",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardPanel({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn(
      "in-[[data-slot=card]:has(>[data-slot=card-footer]:pb-2 flex-1 px-4 pt-2 pb-4",
      className
    ),
    "data-slot": "card-panel",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export function CardFooter({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">): React.ReactElement {
  const defaultProps = {
    className: cn("flex items-center justify-end px-4 pb-4", className),
    "data-slot": "card-footer",
  }

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  })
}

export { CardPanel as CardContent }
