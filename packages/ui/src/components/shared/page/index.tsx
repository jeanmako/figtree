"use client"
/**
 *      <Page
 *        backAction={{ content: "Products", url: "/products" }}
 *        title="3/4 inch Leather pet collar"
 *        titleMetadata={<Badge>Paid</Badge>}
 *        subtitle="Perfect for any pet"
 *        compactTitle
 *        primaryAction={{ content: "Save", disabled: true }}
 *        secondaryActions={[
 *          { content: "Duplicate", onAction: duplicate },
 *          { content: "View on your store", url: "/store", external: true },
 *        ]}
 *        actionGroups={[
 *          {
 *            title: "Promote",
 *            actions: [{ content: "Share on Facebook", onAction: share }],
 *          },
 *        ]}
 *        pagination={{ hasPrevious: true, hasNext: true, onNext, onPrevious }}
 *      >
 *        {children}
 *      </Page>
 */

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@figtree/ui/lib/utils"
import { Text } from "@figtree/ui/components/text"

import { PageBreadcrumb } from "./breadcrumb"
import {
  ActionGroupMenu,
  PageSecondaryActions,
  PrimaryActionButton,
  hasContent,
  isActionList,
  isPropsObject,
  type PageAction,
  type PageActionGroup,
  type PageBackAction,
  type PagePrimaryAction,
} from "./page-actions"
import { Pagination, type PaginationProps } from "./pagination"
import { ScrollArea } from "@figtree/ui/components/scroll-area"

const pageVariants = cva("mx-auto flow-root w-full px-4 pt-4 pb-6", {
  variants: {
    width: {
      default: "max-w-none",
      narrow: "max-w-2xl",
      medium: "max-w-4xl",
    },
  },
  defaultVariants: {
    width: "default",
  },
})

type PageContainerProps = React.ComponentProps<"div">

function PageContainer({ className, ...props }: PageContainerProps) {
  return (
    <div
      data-slot="page"
      className={cn(
        "@container relative flex h-full min-h-0 w-full flex-col bg-surface",
        className
      )}
      {...props}
    />
  )
}

type PageHeaderProps = React.ComponentProps<"header"> & {
  visuallyHidden?: boolean
}

function PageHeader({
  className,
  visuallyHidden = false,
  ...props
}: PageHeaderProps) {
  return (
    <header
      data-slot="page-header"
      className={cn(
        "group/page-header flex h-11 shrink-0 items-center border-b border-border-subtler px-2",
        visuallyHidden && "sr-only min-h-0",
        className
      )}
      {...props}
    />
  )
}

function PageHeaderContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-header-content"
      className={cn(
        "flex h-full w-full flex-wrap items-center gap-2",
        className
      )}
      {...props}
    />
  )
}

function PageNav({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-nav"
      className={cn("flex w-full items-center gap-4 print:hidden", className)}
      {...props}
    />
  )
}

function PageHeading({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-heading"
      className={cn(
        "flex h-full min-w-0 flex-1 basis-64 flex-wrap items-center gap-x-1 gap-y-1",
        className
      )}
      {...props}
    />
  )
}

function PageTitleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-title-group"
      className={cn("min-w-0 flex-1 basis-40", className)}
      {...props}
    />
  )
}

type PageTitleProps = React.ComponentProps<"h1"> & {
  metadata?: React.ReactNode
  actionGroups?: PageActionGroup[]
}

function PageTitle({
  className,
  metadata,
  actionGroups = [],
  children,
  ...props
}: PageTitleProps) {
  return (
    <div
      data-slot="page-title-row"
      className="flex min-w-0 flex-wrap items-center gap-x-2"
    >
      <Text
        as="span"
        variant="headingSm"
        fontWeight="medium"
        truncate
        alignment="start"
        aria-current="page"
        aria-disabled="true"
        className={className}
        data-slot="page-title"
        role="link"
        {...props}
      >
        {children}
      </Text>
      {metadata ? <div className="shrink-0">{metadata}</div> : null}
      {actionGroups.map((group) => (
        <ActionGroupMenu key={group.title} group={group} />
      ))}
    </div>
  )
}

function PageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-actions"
      className={cn(
        "ml-auto flex shrink-0 flex-wrap items-center justify-end gap-1 self-start print:hidden",
        className
      )}
      {...props}
    />
  )
}

function PageMetadata({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-metadata"
      className={cn(
        "flex h-full flex-wrap items-center text-tiny font-medium text-quiet",
        className
      )}
      {...props}
    />
  )
}

type PageContentProps = React.ComponentProps<"div"> &
  VariantProps<typeof pageVariants> & {
    /**
     * Add vertical padding. Use when the page has no header, so content
     * doesn't butt against the top edge. `Page` sets this automatically.
     */
    spaced?: boolean
  }

/** Content area below the header. */
function PageContent({
  className,
  width,
  spaced = false,
  ...props
}: PageContentProps) {
  return (
    <ScrollArea className="flex-1">
      <div
        data-slot="page-content"
        className={cn(
          pageVariants({ width }),
          spaced && "py-2 @lg:py-5",
          className
        )}
        {...props}
      />
    </ScrollArea>
  )
}

interface PageProps
  extends
    Omit<React.ComponentProps<"div">, "title">,
    VariantProps<typeof pageVariants> {
  /** Page title, rendered as the page's `<h1>`. */
  title?: string
  /** Status shown right after the title, such as a badge. */
  titleMetadata?: React.ReactNode
  /** Extra details in a row under the heading. */
  additionalMetadata?: React.ReactNode
  /**
   * Link back to the parent page, shown on the title line. Pass an array for a
   * longer trail, outermost first.
   */
  backAction?: PageBackAction | PageBackAction[]
  /** A ready-made breadcrumb. Takes precedence over `backAction`. */
  breadcrumbs?: React.ReactNode
  /** The main page-level action. A props object or a node. */
  primaryAction?: PagePrimaryAction | React.ReactNode
  /**
   * Page-level actions beside the primary action: an array of props objects, or
   * a node (in which case `actionGroups` is ignored).
   */
  secondaryActions?: PageAction[] | React.ReactNode
  /** Groups of actions, each shown as a menu button titled with the group. */
  actionGroups?: PageActionGroup[]
  /** Page-level pagination. `Pagination` props, or a node. */
  pagination?: PaginationProps | React.ReactNode
  /** Accessible name of the rolled-up actions menu on narrow pages. */
  moreActionsLabel?: string
  /** Hide the header visually; it stays available to screen readers. */
  titleHidden?: boolean
  /**
   * Announced to screen readers when the page is ready. Defaults to
   * "{title}. This page is ready". Pass your own string to localise it.
   */
  pageReadyLabel?: string
  /**
   * Whether the background of the page container should be transparent
   */
  glass?: boolean
}

function toBreadcrumbLink(action: PageBackAction) {
  return {
    label: action.content,
    accessibilityLabel: action.accessibilityLabel,
    href: action.url,
    onClick: action.onAction,
    render: action.render,
    tooltip: action.helpText,
  }
}

function Page({
  title,
  titleMetadata,
  additionalMetadata,
  backAction,
  breadcrumbs,
  primaryAction,
  secondaryActions,
  actionGroups = [],
  pagination,
  moreActionsLabel,
  titleHidden = false,
  pageReadyLabel,
  width,
  className,
  glass = false,
  children,
  ...props
}: PageProps) {
  // Back link / breadcrumbs
  const backLinks =
    backAction == null
      ? []
      : Array.isArray(backAction)
        ? backAction
        : [backAction]

  const breadcrumbNode = hasContent(breadcrumbs) ? (
    breadcrumbs
  ) : backLinks.length > 0 ? (
    <PageBreadcrumb
      className="ps-2"
      backLink={backLinks.map(toBreadcrumbLink)}
    />
  ) : null

  // Primary action
  const primaryNode = isPropsObject<PagePrimaryAction>(primaryAction) ? (
    <PrimaryActionButton action={primaryAction} />
  ) : (
    primaryAction
  )

  // Secondary actions: descriptors and groups become buttons and menus; a node
  // is rendered as is and `actionGroups` is ignored, as in Polaris.
  const secondaryList = isActionList(secondaryActions) ? secondaryActions : []
  const secondaryIsNode =
    hasContent(secondaryActions as React.ReactNode) &&
    !isActionList(secondaryActions)

  const titleActionGroups = secondaryIsNode ? [] : actionGroups

  const secondaryNode = secondaryIsNode ? (
    (secondaryActions as React.ReactNode)
  ) : secondaryList.length > 0 ? (
    <PageSecondaryActions
      actions={secondaryList}
      groups={[]}
      rollupLabel={
        moreActionsLabel ??
        (title ? `More actions for ${title}` : "More actions")
      }
    />
  ) : null

  // Pagination
  const paginationNode = isPropsObject<PaginationProps>(pagination) ? (
    <Pagination {...pagination} />
  ) : (
    pagination
  )

  const hasBreadcrumbs = breadcrumbNode != null
  const hasPagination = hasContent(paginationNode as React.ReactNode)
  const hasActions =
    hasContent(primaryNode as React.ReactNode) ||
    hasContent(secondaryNode as React.ReactNode)

  const hasHeader =
    Boolean(title) || hasActions || hasBreadcrumbs || hasPagination

  const readyLabel =
    pageReadyLabel ?? (title ? `${title}. This page is ready` : undefined)

  return (
    <PageContainer className={cn(glass && "bg-transparent")} {...props}>
      {hasHeader ? (
        <PageHeader visuallyHidden={titleHidden}>
          {readyLabel ? (
            <div role="status" className="sr-only">
              {readyLabel}
            </div>
          ) : null}

          <PageHeaderContent>
            {hasBreadcrumbs || title ? (
              <PageHeading>
                {breadcrumbNode}
                {title ? (
                  <PageTitleGroup>
                    {title ? (
                      <PageTitle
                        className={cn(!hasBreadcrumbs && "ps-2")}
                        metadata={titleMetadata}
                        actionGroups={titleActionGroups}
                      >
                        {title}
                      </PageTitle>
                    ) : null}
                  </PageTitleGroup>
                ) : null}
              </PageHeading>
            ) : null}
            {hasContent(additionalMetadata) ? (
              <PageMetadata>{additionalMetadata}</PageMetadata>
            ) : null}
            {hasActions || hasPagination ? (
              <PageActions className="h-full">
                {secondaryNode}
                {primaryNode}
                {paginationNode}
              </PageActions>
            ) : null}
          </PageHeaderContent>
        </PageHeader>
      ) : null}

      <PageContent width={width} className={className} spaced={!hasHeader}>
        {children}
      </PageContent>
    </PageContainer>
  )
}

export {
  Page,
  PageActions,
  PageContainer,
  PageContent,
  PageHeader,
  PageHeaderContent,
  PageHeading,
  PageMetadata,
  PageNav,
  PageTitle,
  PageTitleGroup,
  pageVariants,
}
export type {
  PageAction,
  PageActionGroup,
  PageBackAction,
  PageContainerProps,
  PageContentProps,
  PageHeaderProps,
  PagePrimaryAction,
  PageProps,
  PageTitleProps,
}
