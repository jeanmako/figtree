"use client"

import * as React from "react"

import { Button } from "@figtree/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@figtree/ui/components/card"
import { Checkbox } from "@figtree/ui/components/checkbox"
import { Label } from "@figtree/ui/components/label"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@figtree/ui/components/collapsible"
import { Text } from "@figtree/ui/components/text"
import { Icons } from "@figtree/ui/components/icons"
import { cn } from "@figtree/ui/lib/utils"

// Base UI allows `className` to be a function; our parts only accept strings.
type TriggerProps = Omit<React.ComponentProps<typeof Button>, "className"> & {
  className?: string
}

function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value: T | undefined
  defaultValue: T
  onChange?: (value: T) => void
}) {
  const [internal, setInternal] = React.useState<T>(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? (value as T) : internal

  const set = React.useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next)
      onChange?.(next)
    },
    [isControlled, onChange]
  )

  return [current, set] as const
}

interface SetupGuideContextValue {
  /** Whether the whole guide (the steps/sections list) is expanded. */
  open: boolean
  setOpen: (open: boolean) => void
  /** Flat steps: the step whose details are currently shown (accordion), or null. */
  activeStep: string | null
  setActiveStep: (id: string | null) => void
  /** Sectioned guide: the section currently expanded (accordion), or null. */
  activeSection: string | null
  setActiveSection: (id: string | null) => void
  /** Sectioned guide: the item whose details are shown (one at a time), or null. */
  activeItem: string | null
  setActiveItem: (id: string | null) => void
}

const SetupGuideContext = React.createContext<SetupGuideContextValue | null>(
  null
)

function useSetupGuide() {
  const context = React.useContext(SetupGuideContext)
  if (!context) {
    throw new Error("SetupGuide parts must be used within <SetupGuide>.")
  }
  return context
}

interface SetupGuideStepContextValue {
  value: string
  checkboxId: string
  completed: boolean
  open: boolean
  onCompletedChange?: (completed: boolean) => void
}

const SetupGuideStepContext =
  React.createContext<SetupGuideStepContextValue | null>(null)

function useSetupGuideStep() {
  const context = React.useContext(SetupGuideStepContext)
  if (!context) {
    throw new Error(
      "SetupGuideStep parts must be used within <SetupGuideStep>."
    )
  }
  return context
}

interface SetupGuideSectionContextValue {
  value: string
  open: boolean
}

const SetupGuideSectionContext =
  React.createContext<SetupGuideSectionContextValue | null>(null)

function useSetupGuideSection() {
  const context = React.useContext(SetupGuideSectionContext)
  if (!context) {
    throw new Error(
      "SetupGuideSection parts must be used within <SetupGuideSection>."
    )
  }
  return context
}

interface SetupGuideItemContextValue {
  value: string
  titleId: string
  completed: boolean
  open: boolean
  onCompletedChange?: (completed: boolean) => void
}

const SetupGuideItemContext =
  React.createContext<SetupGuideItemContextValue | null>(null)

function useSetupGuideItem() {
  const context = React.useContext(SetupGuideItemContext)
  if (!context) {
    throw new Error(
      "SetupGuideItem parts must be used within <SetupGuideItem>."
    )
  }
  return context
}

interface SetupGuideProps extends React.ComponentProps<typeof Card> {
  /** Controlled expanded state of the guide. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Flat steps: controlled id of the step whose details are shown. `null` means none. */
  activeStep?: string | null
  defaultActiveStep?: string | null
  onActiveStepChange?: (id: string | null) => void
  /** Sectioned guide: controlled id of the expanded section. `null` means none. */
  activeSection?: string | null
  defaultActiveSection?: string | null
  onActiveSectionChange?: (id: string | null) => void
  /** Sectioned guide: controlled id of the item whose details are shown. */
  activeItem?: string | null
  defaultActiveItem?: string | null
  onActiveItemChange?: (id: string | null) => void
}

function SetupGuide({
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  activeStep: activeStepProp,
  defaultActiveStep = null,
  onActiveStepChange,
  activeSection: activeSectionProp,
  defaultActiveSection = null,
  onActiveSectionChange,
  activeItem: activeItemProp,
  defaultActiveItem = null,
  onActiveItemChange,
  className,
  ...props
}: SetupGuideProps) {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const [activeStep, setActiveStep] = useControllableState<string | null>({
    value: activeStepProp,
    defaultValue: defaultActiveStep,
    onChange: onActiveStepChange,
  })
  const [activeSection, setActiveSection] = useControllableState<string | null>(
    {
      value: activeSectionProp,
      defaultValue: defaultActiveSection,
      onChange: onActiveSectionChange,
    }
  )
  const [activeItem, setActiveItem] = useControllableState<string | null>({
    value: activeItemProp,
    defaultValue: defaultActiveItem,
    onChange: onActiveItemChange,
  })

  const context = React.useMemo(
    () => ({
      open,
      setOpen,
      activeStep,
      setActiveStep,
      activeSection,
      setActiveSection,
      activeItem,
      setActiveItem,
    }),
    [
      open,
      setOpen,
      activeStep,
      setActiveStep,
      activeSection,
      setActiveSection,
      activeItem,
      setActiveItem,
    ]
  )

  return (
    <SetupGuideContext.Provider value={context}>
      <Card
        data-slot="setup-guide"
        className={cn("gap-2", className)}
        {...props}
      />
    </SetupGuideContext.Provider>
  )
}

function SetupGuideHeader({
  className,
  ...props
}: React.ComponentProps<typeof CardHeader>) {
  return (
    <CardHeader
      data-slot="setup-guide-header"
      className={cn(
        "flex flex-row items-start justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

function SetupGuideInfo({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-info"
      className={cn("space-y-2", className)}
      {...props}
    />
  )
}

function SetupGuideTitle({
  className,
  ...props
}: React.ComponentProps<typeof CardTitle>) {
  return (
    <CardTitle
      data-slot="setup-guide-title"
      className={cn(className)}
      {...props}
    />
  )
}

function SetupGuideDescription({
  className,
  ...props
}: React.ComponentProps<typeof CardDescription>) {
  return (
    <CardDescription
      data-slot="setup-guide-description"
      className={cn(className)}
      {...props}
    />
  )
}

interface SetupGuideProgressProps extends React.ComponentProps<"p"> {
  completed: number
  total: number
  /** Thin progress bar next to the text. Defaults to true. */
  showBar?: boolean
  /** Whether to use a compact text format (e.g. "3/5 steps completed"). Better when showBar is true. Defaults to false. */
  compact?: boolean
}

function SetupGuideProgress({
  completed,
  total,
  showBar = true,
  compact = false,
  className,
  children,
  ...props
}: SetupGuideProgressProps) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div
      data-slot="setup-guide-progress"
      className={cn("mt-2 flex items-center gap-2", className)}
    >
      <Text
        as="p"
        aria-live="polite"
        variant="headingSm"
        tone="quiet"
        fontWeight="regular"
        {...props}
      >
        {children ??
          `${completed} ${compact ? "/" : "out of"} ${total} steps completed`}
      </Text>
      {showBar && (
        <div
          role="progressbar"
          aria-label="Setup progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={completed}
          className="h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-platinum"
        >
          <div
            className="h-full min-w-1.5 rounded-full bg-primary transition-[width] duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      )}
    </div>
  )
}

function SetupGuideControls({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-controls"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function SetupGuideDismiss({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="setup-guide-dismiss"
      variant="ghost"
      size="icon"
      aria-label="Dismiss guide"
      className={cn("text-muted-foreground", className)}
      {...props}
    >
      {children ?? <Icons.x className="size-4" />}
    </Button>
  )
}

function SetupGuideToggle({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { open, setOpen } = useSetupGuide()

  return (
    <Button
      data-slot="setup-guide-toggle"
      variant="ghost"
      size="icon"
      aria-label={open ? "Collapse setup guide" : "Expand setup guide"}
      aria-expanded={open}
      className={cn("text-muted-foreground", className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) setOpen(!open)
      }}
      {...props}
    >
      {children ??
        (open ? (
          <Icons.chevronUp className="size-4" />
        ) : (
          <Icons.chevronDown className="size-4" />
        ))}
    </Button>
  )
}

function SetupGuideContent({
  className,
  ...props
}: React.ComponentProps<typeof CardContent>) {
  const { open } = useSetupGuide()

  return (
    <Collapsible open={open}>
      <CollapsibleContent>
        <CardContent
          data-slot="setup-guide-content"
          className={cn(className)}
          {...props}
        />
      </CollapsibleContent>
    </Collapsible>
  )
}

function SetupGuideSteps({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="setup-guide-steps"
      className={cn(
        "overflow-hidden rounded-lg border bg-background",
        className
      )}
      {...props}
    />
  )
}

interface SetupGuideStepProps extends React.ComponentProps<"li"> {
  /** Unique id of the step. Matched against the guide's `activeStep`. */
  value: string
  completed: boolean
  onCompletedChange?: (completed: boolean) => void
}

function SetupGuideStep({
  value,
  completed,
  onCompletedChange,
  className,
  children,
  ...props
}: SetupGuideStepProps) {
  const { activeStep, setActiveStep } = useSetupGuide()
  const checkboxId = React.useId()
  const open = activeStep === value

  const context = React.useMemo(
    () => ({ value, checkboxId, completed, open, onCompletedChange }),
    [value, checkboxId, completed, open, onCompletedChange]
  )

  return (
    <SetupGuideStepContext.Provider value={context}>
      <li
        data-slot="setup-guide-step"
        data-state={completed ? "completed" : "incomplete"}
        className={cn("border-t first:border-t-0", className)}
        {...props}
      >
        <Collapsible
          open={open}
          onOpenChange={(next) => setActiveStep(next ? value : null)}
        >
          {children}
        </Collapsible>
      </li>
    </SetupGuideStepContext.Provider>
  )
}

function SetupGuideStepHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-step-header"
      className={cn("flex items-center gap-4 p-3", className)}
      {...props}
    />
  )
}

function SetupGuideStepHeading({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-step-heading"
      className={cn("flex w-full", className)}
      {...props}
    />
  )
}

function SetupGuideStepCheckbox(
  props: Omit<
    React.ComponentProps<typeof Checkbox>,
    "id" | "checked" | "onCheckedChange"
  > & { label: string }
) {
  const { checkboxId, completed, onCompletedChange } = useSetupGuideStep()

  return (
    <Label
      data-slot="setup-guide-step-checkbox"
      htmlFor={checkboxId}
      className="flex items-center gap-2 py-1"
    >
      <Checkbox
        id={checkboxId}
        checked={completed}
        onCheckedChange={(checked) => onCompletedChange?.(checked)}
        {...props}
      />
      <Text
        as="span"
        variant="headingSm"
        fontWeight="regular"
        tone="special"
        className="cursor-pointer leading-6"
      >
        {props.label}
      </Text>
    </Label>
  )
}

function SetupGuideStepTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { open } = useSetupGuideStep()

  return (
    <CollapsibleTrigger
      render={
        <Button
          data-slot="setup-guide-step-trigger"
          variant="ghost"
          size="icon"
          aria-label="Toggle step details"
          className={cn("text-muted-foreground", className)}
          {...props}
        />
      }
    >
      {children ??
        (open ? (
          <Icons.chevronUp className="size-4" />
        ) : (
          <Icons.chevronDown className="size-4" />
        ))}
    </CollapsibleTrigger>
  )
}

function SetupGuideStepContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <CollapsibleContent>
      <div className="px-3 pb-3">
        <div
          data-slot="setup-guide-step-content"
          className={cn(
            "flex items-center gap-4 rounded-md bg-platinum p-4",
            className
          )}
          {...props}
        />
      </div>
    </CollapsibleContent>
  )
}

function SetupGuideStepBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-step-body"
      className={cn("flex-1 space-y-2", className)}
      {...props}
    />
  )
}

function SetupGuideStepDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <Text
      data-slot="setup-guide-step-description"
      as="p"
      variant="headingSm"
      fontWeight="regular"
      tone="special"
      className={cn(className)}
      {...props}
    />
  )
}

function SetupGuideStepActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-step-actions"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  )
}

function SetupGuideStepIllustration({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-step-illustration"
      className={cn("size-20 shrink-0", className)}
      {...props}
    />
  )
}

function SetupGuideSections({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-sections"
      className={cn(
        "overflow-hidden rounded-lg border bg-background",
        className
      )}
      {...props}
    />
  )
}

interface SetupGuideSectionProps extends React.ComponentProps<"section"> {
  /** Unique id of the section. Matched against the guide's `activeSection`. */
  value: string
}

function SetupGuideSection({
  value,
  className,
  children,
  ...props
}: SetupGuideSectionProps) {
  const { activeSection, setActiveSection } = useSetupGuide()
  const open = activeSection === value

  const context = React.useMemo(() => ({ value, open }), [value, open])

  return (
    <SetupGuideSectionContext.Provider value={context}>
      <section
        data-slot="setup-guide-section"
        data-state={open ? "open" : "closed"}
        className={cn("border-t first:border-t-0", className)}
        {...props}
      >
        <Collapsible
          open={open}
          onOpenChange={(next) => setActiveSection(next ? value : null)}
        >
          {children}
        </Collapsible>
      </section>
    </SetupGuideSectionContext.Provider>
  )
}

function SetupGuideSectionHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-section-header"
      className={cn("flex items-center gap-4 p-3", className)}
      {...props}
    />
  )
}

function SetupGuideSectionTitle({
  className,
  ...props
}: React.ComponentProps<typeof CardTitle>) {
  return (
    <CardTitle
      data-slot="setup-guide-section-title"
      className={cn("font-medium", className)}
      {...props}
    />
  )
}

function SetupGuideSectionTrigger({
  className,
  children,
  ...props
}: TriggerProps) {
  const { open } = useSetupGuideSection()

  return (
    <CollapsibleTrigger
      render={
        <Button
          data-slot="setup-guide-section-trigger"
          variant="ghost"
          size="icon"
          aria-label="Toggle section details"
          className={cn(className)}
          {...props}
        />
      }
    >
      {children ??
        (open ? (
          <Icons.chevronUp className="size-4" />
        ) : (
          <Icons.chevronDown className="size-4" />
        ))}
    </CollapsibleTrigger>
  )
}

function SetupGuideSectionContent({
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent data-slot="setup-guide-section-content" {...props} />
  )
}

// Items: the rows inside a section

function SetupGuideItems({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="setup-guide-items"
      className={cn("flex flex-col gap-0.5 px-3 pb-3", className)}
      {...props}
    />
  )
}

interface SetupGuideItemProps extends Omit<
  React.ComponentProps<"li">,
  "value"
> {
  /** Unique id of the item. Matched against the guide's `activeItem`. */
  value: string
  completed: boolean
  /**
   * Makes the checkbox interactive. Leave it out when completion is derived
   * from real data, which renders the checkbox as read-only.
   */
  onCompletedChange?: (completed: boolean) => void
}

function SetupGuideItem({
  value,
  completed,
  onCompletedChange,
  className,
  children,
  ...props
}: SetupGuideItemProps) {
  const { activeItem, setActiveItem } = useSetupGuide()
  const titleId = React.useId()
  const open = activeItem === value

  const context = React.useMemo(
    () => ({ value, titleId, completed, open, onCompletedChange }),
    [value, titleId, completed, open, onCompletedChange]
  )

  return (
    <SetupGuideItemContext.Provider value={context}>
      <li
        data-slot="setup-guide-item"
        data-state={open ? "open" : "closed"}
        data-completed={completed ? "" : undefined}
        className={cn(
          "rounded-md p-2 transition-colors data-[state=open]:bg-platinum",
          className
        )}
        {...props}
      >
        <Collapsible
          open={open}
          onOpenChange={(next) => setActiveItem(next ? value : null)}
        >
          {children}
        </Collapsible>
      </li>
    </SetupGuideItemContext.Provider>
  )
}

function SetupGuideItemHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-item-header"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  )
}

function SetupGuideItemCheckbox({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Checkbox>, "checked" | "onCheckedChange">) {
  const { titleId, completed, onCompletedChange } = useSetupGuideItem()

  return (
    <Checkbox
      data-slot="setup-guide-item-checkbox"
      aria-labelledby={titleId}
      checked={completed}
      // No handler means completion is derived from live data: the checkbox
      // shows state but doesn't toggle.
      readOnly={!onCompletedChange}
      onCheckedChange={(checked) => onCompletedChange?.(checked)}
      className={cn(!onCompletedChange && "cursor-default", className)}
      {...props}
    />
  )
}

function SetupGuideItemTitle({ className, children, ...props }: TriggerProps) {
  const { titleId } = useSetupGuideItem()

  return (
    <CollapsibleTrigger
      data-slot="setup-guide-item-title"
      id={titleId}
      className={cn(
        "cursor-pointer text-left outline-none focus-visible:underline",
        className
      )}
      {...props}
    >
      <Text
        as="span"
        variant="headingSm"
        fontWeight="regular"
        tone="special"
        className="leading-none"
      >
        {children}
      </Text>
    </CollapsibleTrigger>
  )
}

function SetupGuideItemContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <CollapsibleContent className="ps-6">
      <div
        data-slot="setup-guide-item-content"
        className={cn("flex flex-col gap-3 pt-2 pb-1", className)}
        {...props}
      />
    </CollapsibleContent>
  )
}

function SetupGuideItemDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <Text
      data-slot="setup-guide-item-description"
      as="p"
      variant="headingSm"
      fontWeight="regular"
      tone="special"
      className={cn(className)}
      {...props}
    />
  )
}

function SetupGuideItemActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="setup-guide-item-actions"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  )
}

/** Shown only while the item is open, to the right of the whole item. */
function SetupGuideItemIllustration({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { open } = useSetupGuideItem()
  if (!open) return null

  return (
    <div
      data-slot="setup-guide-item-illustration"
      aria-hidden="true"
      className={cn(
        "col-start-3 row-span-2 row-start-1 ml-4 hidden w-36 self-center overflow-hidden rounded-md sm:block",
        className
      )}
      {...props}
    />
  )
}

// TODO: There are some components that will probably not be needed. Flush them later

export {
  SetupGuide,
  SetupGuideHeader,
  SetupGuideInfo,
  SetupGuideTitle,
  SetupGuideDescription,
  SetupGuideProgress,
  SetupGuideControls,
  SetupGuideDismiss,
  SetupGuideToggle,
  SetupGuideContent,
  SetupGuideSteps,
  SetupGuideStep,
  SetupGuideStepHeader,
  SetupGuideStepHeading,
  SetupGuideStepCheckbox,
  SetupGuideStepTrigger,
  SetupGuideStepContent,
  SetupGuideStepBody,
  SetupGuideStepDescription,
  SetupGuideStepActions,
  SetupGuideStepIllustration,
  SetupGuideSections,
  SetupGuideSection,
  SetupGuideSectionHeader,
  SetupGuideSectionTitle,
  SetupGuideSectionTrigger,
  SetupGuideSectionContent,
  SetupGuideItems,
  SetupGuideItem,
  SetupGuideItemHeader,
  SetupGuideItemCheckbox,
  SetupGuideItemTitle,
  SetupGuideItemContent,
  SetupGuideItemDescription,
  SetupGuideItemActions,
  SetupGuideItemIllustration,
  useSetupGuide,
  useSetupGuideStep,
  useSetupGuideSection,
  useSetupGuideItem,
}
export type {
  SetupGuideProps,
  SetupGuideStepProps,
  SetupGuideProgressProps,
  SetupGuideSectionProps,
  SetupGuideItemProps,
}
