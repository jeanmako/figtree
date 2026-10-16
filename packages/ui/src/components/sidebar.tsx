"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { PanelLeftIcon } from "lucide-react"
import { useIsMobile } from "@figtree/ui/hooks/use-mobile"
import { cn } from "@figtree/ui/lib/utils"
import { Button } from "@figtree/ui/components/button"
import { Input } from "@figtree/ui/components/input"
import { Separator } from "@figtree/ui/components/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@figtree/ui/components/sheet"
import { Skeleton } from "@figtree/ui/components/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@figtree/ui/components/tooltip"
import { mergeProps, useRender } from "@base-ui/react"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextProps = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
  hovered: boolean
  setHovered: (hovered: boolean) => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }
  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)
  const [hovered, setHovered] = React.useState(false)

  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  const state = open ? "expanded" : "collapsed"

  React.useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHovered(false)
    }
  }, [open])

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      hovered,
      setHovered,
    }),
    [
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      hovered,
      setHovered,
    ]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider>
        <div
          data-slot="sidebar-wrapper"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            "group/sidebar-wrapper flex min-h-svh w-full",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side = "left",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right"
  collapsible?: "offcanvas" | "none"
}) {
  const {
    isMobile,
    state,
    openMobile,
    setOpenMobile,
    hovered,
    setHovered,
    open,
  } = useSidebar()

  // Track collapsing transition: keeps expanded styling while animating out
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_collapsing, setCollapsing] = React.useState(false)
  const prevOpenRef = React.useRef(open)

  React.useEffect(() => {
    // Detect open -> closed transition
    if (prevOpenRef.current && !open) {
      setCollapsing(true)
    }
    prevOpenRef.current = open
  }, [open])

  const handleMouseLeave = React.useCallback(() => {
    setHovered(false)
  }, [setHovered])

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",

          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
      className="group peer hidden text-sidebar-foreground md:block"
      data-state={state}
      data-hovered={hovered ? "true" : undefined}
      data-collapsible={state === "collapsed" ? "offcanvas" : ""}
      data-side={side}
      data-slot="sidebar"
    >
      {/* Sidebar gap - only takes up space when expanded (not when hover-peeking) */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative bg-transparent transition-[width] duration-300 ease-linear",
          "group-data-[side=right]:rotate-180",
          open ? "w-(--sidebar-width)" : "w-0"
        )}
      />

      {/* Single sidebar container that transitions between expanded / hover-peek / collapsed */}
      <div
        data-slot="sidebar-container"
        onMouseEnter={() => {
          if (!open && !hovered) {
            setHovered(true)
          }
        }}
        onMouseLeave={() => {
          if (!open && hovered) {
            handleMouseLeave()
          }
        }}
        // onTransitionEnd={handleTransitionEnd}
        className={cn(
          "fixed inset-y-0 z-10 hidden md:flex",
          side === "left" ? "left-0" : "right-0",
          open
            ? // Expanded: full height, border, width transition
              "h-svh w-(--sidebar-width) transition-[left,right,width,margin,border-radius,box-shadow] duration-300 ease-linear group-data-[side=left]:border-r group-data-[side=right]:border-l"
            : hovered
              ? // ::before creates an invisible hover safe zone: extends left to cover the margin gap and right for a generous buffer
                cn(
                  "z-50 m-2 h-[calc(100svh-1rem)] w-(--sidebar-width) rounded-lg border border-sidebar-border opacity-100 shadow-3xl transition-[opacity,width] duration-300 ease-in-out",
                  "before:absolute before:-inset-2 before:inset-y-0 before:-right-8 before:content-['']"
                )
              : // Collapsed: zero width, ::after hover zone extends out
                cn(
                  "h-svh w-0 opacity-0 transition-[opacity,width] duration-300 ease-in-out",
                  "after:absolute after:top-0 after:bottom-0 after:w-4 after:opacity-100 after:content-['']",
                  side === "left" ? "after:left-0" : "after:right-0"
                ),
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="relative flex h-full w-full flex-col overflow-hidden rounded-[inherit] bg-sidebar"
        >
          {/* Expand trigger - only shown during hover-peek */}

          {children}
        </div>
      </div>
    </div>
  )
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn("size-8", className)}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeftIcon className="size-5.5" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 hover:after:bg-sidebar-border sm:flex",
        "cursor-col-resize",
        className
      )}
      {...props}
    />
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "relative flex w-full flex-1 flex-col bg-background",
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("h-8 w-full bg-background shadow-none", className)}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn(
        "relative flex flex-col gap-2 px-3 group-data-[state=collapsed]:items-center",
        className
      )}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn(
        "flex flex-col gap-2 p-3 group-data-[state=collapsed]:items-center",
        className
      )}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("mx-auto my-2 w-auto bg-sidebar-border", className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col overflow-auto pt-3 group-data-[state=collapsed]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col pb-3", className)}
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div"> & React.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "mb-1.5 flex shrink-0 items-center px-2 text-xs leading-4 font-medium tracking-snug text-quiet outline-hidden transition-[margin,opacity] duration-300 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
          "group-data-[state=collapsed]:-mt-7 group-data-[state=collapsed]:opacity-0",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-group-label",
      sidebar: "group-label",
    },
  })
}

function SidebarGroupAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<"button"> & React.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(
          "absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
          "after:absolute after:-inset-2 md:after:hidden",
          "group-data-[state=collapsed]:hidden",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-group-action",
      sidebar: "group-action",
    },
  })
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn(
        "flex w-full min-w-0 flex-col gap-0.5 group-data-[state=collapsed]:items-center",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn(
        "group/menu-item relative flex w-full flex-wrap",
        // The short stub under the icon that starts the connector line down to a
        // `connected` sub list. Visible while one of its sub items is active.
        "after:pointer-events-none after:absolute after:top-5.75 after:left-[14.75px] after:h-1.25 after:w-[1.5px] after:bg-sidebar-foreground/30 after:opacity-0 after:transition-opacity has-[[data-variant=connected]_[data-active]]:after:opacity-100",
        className
      )}
      {...props}
    />
  )
}

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md p-2 text-left text-tiny font-medium text-sidebar-foreground ring-0 outline-hidden transition-[width,height,padding,background] duration-300 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-0 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4.5 [&>svg]:shrink-0 [&>svg]:text-duper data-[active=true]:[&>svg]:text-sidebar-accent-foreground!",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent-hover",
        outline:
          "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
      size: {
        default: "h-7",
        sm: "h-8 text-xs",
        lg: "h-12 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function SidebarMenuButton({
  isActive = false,
  variant = "default",
  render,
  size = "default",
  tooltip,
  className,
  ...props
}: useRender.ComponentProps<"button"> & {
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & React.ComponentProps<"button"> & {
    isActive?: boolean
    tooltip?: string | React.ComponentProps<typeof TooltipContent>
  } & VariantProps<typeof sidebarMenuButtonVariants>) {
  const { isMobile, state } = useSidebar()

  const comp = useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(
          sidebarMenuButtonVariants({ variant, size }),
          isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
          className
        ),
      },
      props
    ),
    render: !tooltip ? render : <TooltipTrigger render={render} />,
    state: {
      slot: "sidebar-menu-button",
      sidebar: "menu-button",
      size,
      active: isActive,
    },
  })

  if (!tooltip) {
    return comp
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger render={comp} />
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
      />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  render,
  showOnHover = false,
  ...props
}: useRender.ComponentProps<"button"> &
  React.ComponentProps<"button"> & {
    showOnHover?: boolean
  }) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(
          "absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
          showOnHover &&
            "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-active/menu-button:text-sidebar-accent-foreground aria-expanded:opacity-100 md:opacity-0",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-menu-action",
      sidebar: "menu-action",
    },
  })
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium text-sidebar-foreground tabular-nums select-none",
        "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[state=collapsed]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}) {
  const width = React.useMemo(() => {
    // eslint-disable-next-line react-hooks/purity
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

type SidebarMenuSubVariant = "default" | "connected"

const SidebarMenuSubContext =
  React.createContext<SidebarMenuSubVariant>("default")

/**
 * Sub list. `connected` swaps the left border for a connector, as in the
 * Shopify admin: a line from the parent's icon that turns into an arrow at the
 * active sub item. Use it with a parent item that shows the list only while it
 * is active (see Navigation).
 */
function SidebarMenuSub({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"ul"> & { variant?: SidebarMenuSubVariant }) {
  return (
    <SidebarMenuSubContext.Provider value={variant}>
      <ul
        data-slot="sidebar-menu-sub"
        data-sidebar="menu-sub"
        data-variant={variant}
        className={cn(
          "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5",
          "group-data-[state=collapsed]:hidden",
          // No border, indent or gap: the connector cells stack to form the line.
          variant === "connected" &&
            "mx-0 translate-x-0 gap-0 border-l-0 px-0 py-0",
          className
        )}
        {...props}
      />
    </SidebarMenuSubContext.Provider>
  )
}

/**
 * Shopify's connector geometry: a 21×28 cell, the line at x = 9–10.5, the
 * elbow and arrowhead at the right. These are the exact paths from the Shopify
 * admin, with the hard-coded grays replaced by sidebar tokens.
 */
const CONNECTOR_POINTER =
  "M19 14.25H19.75V15.75H19V14.25ZM10.077 13.362L10.7452 13.0215V13.0215L10.077 13.362ZM11.388 14.673L11.7285 14.0048H11.7285L11.388 14.673ZM10.5 0V10.2H9V0H10.5ZM14.55 14.25H19V15.75H14.55V14.25ZM10.5 10.2C10.5 11.0525 10.5006 11.6467 10.5384 12.1093C10.5755 12.5632 10.6446 12.824 10.7452 13.0215L9.40873 13.7025C9.18239 13.2582 9.08803 12.7781 9.04336 12.2315C8.99942 11.6936 9 11.0277 9 10.2H10.5ZM14.55 15.75C13.7223 15.75 13.0564 15.7506 12.5185 15.7066C11.9719 15.662 11.4918 15.5676 11.0475 15.3413L11.7285 14.0048C11.926 14.1054 12.1868 14.1745 12.6407 14.2116C13.1033 14.2494 13.6975 14.25 14.55 14.25V15.75ZM10.7452 13.0215C10.9609 13.4448 11.3052 13.7891 11.7285 14.0048L11.0475 15.3413C10.3419 14.9817 9.76825 14.4081 9.40873 13.7025L10.7452 13.0215Z"
const CONNECTOR_CHEVRON = "M17 12L20 15L17 18"
/** Light elbow and arrow, shown on hover. It starts at y = 7, not at the top. */
const CONNECTOR_HINT =
  "M9 7.75C9 7.33579 9.33579 7 9.75 7V7C10.1642 7 10.5 7.33579 10.5 7.75V9.95C10.5 10.8025 10.5006 11.3967 10.5384 11.8593C10.5755 12.3132 10.6446 12.574 10.7452 12.7715C10.961 13.1948 11.3052 13.539 11.7285 13.7548C11.926 13.8554 12.1868 13.9245 12.6407 13.9616C13.1033 13.9994 13.6975 14 14.55 14H17.9393L16.2197 12.2803C15.9268 11.9874 15.9268 11.5126 16.2197 11.2197C16.5126 10.9268 16.9874 10.9268 17.2803 11.2197L20.2803 14.2197C20.5732 14.5126 20.5732 14.9874 20.2803 15.2803L17.2803 18.2803C16.9874 18.5732 16.5126 18.5732 16.2197 18.2803C15.9268 17.9874 15.9268 17.5126 16.2197 17.2197L17.9393 15.5H14.5179C13.705 15.5 13.0494 15.5 12.5185 15.4566C11.9719 15.412 11.4918 15.3176 11.0475 15.0913C10.3419 14.7317 9.76825 14.1581 9.40873 13.4525C9.18239 13.0082 9.08803 12.5281 9.04336 11.9815C8.99999 11.4506 8.99999 10.795 9 9.98212V7.75Z"
/** Light arrow only, shown on hover over an item that is above the active one. */
const CONNECTOR_HINT_ARROW =
  "M11.5 15.2751C11.8158 15.3745 12.1522 15.4267 12.5185 15.4566C13.0494 15.5 13.705 15.5 14.5179 15.5H17.9393L16.2197 17.2197C15.9268 17.5126 15.9268 17.9874 16.2197 18.2803C16.5126 18.5732 16.9874 18.5732 17.2803 18.2803L20.2803 15.2803C20.5732 14.9874 20.5732 14.5126 20.2803 14.2197L17.2803 11.2197C16.9874 10.9268 16.5126 10.9268 16.2197 11.2197C15.9268 11.5126 15.9268 11.9874 16.2197 12.2803L17.9393 14H14.55C13.6975 14 13.1033 13.9994 12.6407 13.9616C12.1868 13.9245 11.926 13.8554 11.7285 13.7548C11.6495 13.7145 11.5732 13.6697 11.5 13.6208V15.2751Z"

/**
 * The connector for one sub item in a `connected` list. Every cell holds four
 * layers and CSS picks the visible ones, so there is no React state. Each
 * condition is about this sub item (`group/menu-sub-item`), never about an
 * ancestor, so hovering the parent item does not light anything up. Reading
 * `data-active` on the sub button:
 *
 *  - pointer:    the elbow and arrow. This item is active.
 *  - line:       a straight line. A later sibling is active, so this item is
 *                above the active one.
 *  - hint:       a light elbow and arrow. This item is hovered or focused, is
 *                not disabled, and is not active and not above the active one.
 *  - hint arrow: a light arrow beside the line. Same, but this item is above the
 *                active one, which already shows the line.
 *
 * The cells stack with no gap, so the line is continuous. That is why sub
 * buttons are `h-7`, the sidebar's default row height; change both together.
 * The cell sits at `left-[5.75px]` so the line (9.75px into the cell) lands at
 * 15.5px, the centre of a 15px icon in a `p-2` button (8px + 7.5px). Adjust it
 * if you change the icon size or button padding.
 *
 * The long selectors are written out in full because Tailwind only picks up
 * class names it can read in the source.
 */
function SidebarMenuSubConnector() {
  const layer = "opacity-0 transition-opacity"

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={21}
      height={28}
      viewBox="0 0 21 28"
      fill="none"
      className="pointer-events-none absolute top-0 left-[5.75px] z-10"
    >
      {/* hint: hovered, not above the active item */}
      <path
        d={CONNECTOR_HINT}
        className={cn(
          layer,
          "fill-sidebar-foreground/20",
          "group-[:is(:hover,:focus-within):not(:has([aria-disabled])):not(:has(~li_[data-active])):not(:has([data-active]))]/menu-sub-item:opacity-100"
        )}
      />
      {/* hint arrow: hovered, above the active item */}
      <path
        d={CONNECTOR_HINT_ARROW}
        className={cn(
          layer,
          "fill-sidebar-foreground/20",
          "group-[:is(:hover,:focus-within):not(:has([aria-disabled])):has(~li_[data-active])]/menu-sub-item:opacity-100"
        )}
      />
      {/* line: above the active item */}
      <rect
        x={9}
        width={1.5}
        height={28}
        className={cn(
          layer,
          "fill-sidebar-foreground/30",
          "group-[:has(~li_[data-active])]/menu-sub-item:opacity-100"
        )}
      />
      {/* pointer: the active item */}
      <g
        className={cn(layer, "group-has-data-active/menu-sub-item:opacity-100")}
      >
        <path d={CONNECTOR_POINTER} className="fill-sidebar-foreground/30" />
        <path
          d={CONNECTOR_CHEVRON}
          className="stroke-sidebar-foreground/30"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

function SidebarMenuSubItem({
  className,
  children,
  ...props
}: React.ComponentProps<"li">) {
  const variant = React.useContext(SidebarMenuSubContext)

  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    >
      {variant === "connected" ? <SidebarMenuSubConnector /> : null}
      {children}
    </li>
  )
}

function SidebarMenuSubButton({
  render,
  size = "md",
  isActive = false,
  className,
  ...props
}: useRender.ComponentProps<"a"> &
  React.ComponentProps<"a"> & {
    size?: "sm" | "md"
    isActive?: boolean
  }) {
  const variant = React.useContext(SidebarMenuSubContext)

  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-tiny! font-medium text-duper ring-sidebar-ring outline-hidden group-data-[collapsible=icon]:hidden hover:bg-sidebar-accent-hover hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[size=md]:text-sm data-[size=sm]:text-xs data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
          // In a connected list: label aligned with the parent's label (8px
          // padding + 15px icon + 8px gap), muted until active.
          variant === "connected" && "translate-x-0 pl-7.75",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-menu-sub-button",
      sidebar: "menu-sub-button",
      size,
      active: isActive,
    },
  })
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
