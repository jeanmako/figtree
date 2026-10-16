"use client"

/**
 * Pagination adapters
 * ----------------------------------------------------------------------------
 * `<Pagination />` is presentational. These helpers turn the state you already
 * have (a page number from the URL, a cursor from an API response) into the
 * props it needs. They don't import TanStack Query, tRPC or nuqs, so they work
 * with any of them.
 *
 * Pick the mode by what your API returns:
 *
 *  - Page numbers + total or "has more"  →  `getPagePaginationProps`
 *    State is yours to store, typically the URL via nuqs, so pages are
 *    shareable and survive reload.
 *
 *  - Opaque cursors (`nextCursor`)       →  `useCursorPagination`
 *    Cursors can't be derived, so the hook keeps a history stack to support
 *    "previous". That state lives in memory, not in the URL.
 *
 * Data fetching
 * ----------------------------------------------------------------------------
 * Use a plain `useQuery` keyed by the page or cursor with
 * `placeholderData: keepPreviousData`, and pass `isPlaceholderData` and
 * `isFetching` through. Don't use `useInfiniteQuery` here: it accumulates pages
 * for "load more" lists, which is a different model from prev/next.
 *
 *      const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1))
 *      const trpc = useTRPC()
 *      const { data, isFetching, isPlaceholderData } = useQuery({
 *        ...trpc.services.list.queryOptions({ page, pageSize: 25, ...filters }),
 *        placeholderData: keepPreviousData,
 *      })
 *
 *      <Pagination
 *        {...getPagePaginationProps({
 *          page,
 *          pageSize: 25,
 *          total: data?.total,
 *          onPageChange: setPage,
 *          isPlaceholderData,
 *          isFetching,
 *        })}
 *      />
 *
 * Reset on filter change
 * ----------------------------------------------------------------------------
 * Changing filters, search or sort must send the user back to page one (or call
 * `reset()` in cursor mode). Otherwise they can land on a page that no longer
 * exists. With nuqs, set the filter and `page: 1` in the same update.
 */

import * as React from "react"

import type { PaginationProps } from "./pagination"

/** The subset of `PaginationProps` these helpers produce. Spread it onto `<Pagination />`. */
type PaginationState = Pick<
  PaginationProps,
  "hasNext" | "hasPrevious" | "onNext" | "onPrevious" | "label" | "loading"
>

/* -------------------------------------------------------------------------- */
/*  Page numbers                                                              */
/* -------------------------------------------------------------------------- */

interface PagePaginationOptions {
  /** Current page, starting at 1. */
  page: number
  /** Items per page. */
  pageSize: number
  /** Called with the new page number. Wire to `setPage` from nuqs or state. */
  onPageChange: (page: number) => void
  /** Total item count. Enables the "1–25 of 340" label and the last-page check. */
  total?: number
  /**
   * Whether another page exists. Use when the API has no total (for example
   * you fetch `pageSize + 1` rows). Takes precedence over `total`.
   */
  hasNextPage?: boolean
  /** From the query. While true, the data shown belongs to the previous page, so next is held back. */
  isPlaceholderData?: boolean
  /** From the query. Marks the control busy. */
  isFetching?: boolean
}

/**
 * Derives pagination props from page-number state.
 *
 * The label is English ("1–25 of 340"). Override `label` after spreading to
 * localise it.
 */
function getPagePaginationProps({
  page,
  pageSize,
  onPageChange,
  total,
  hasNextPage,
  isPlaceholderData = false,
  isFetching = false,
}: PagePaginationOptions): PaginationState {
  const lastPage =
    total != null ? Math.max(1, Math.ceil(total / pageSize)) : undefined

  const hasMore = hasNextPage ?? (lastPage != null && page < lastPage)

  let label: React.ReactNode
  if (total != null && total > 0) {
    const from = (page - 1) * pageSize + 1
    const to = Math.min(page * pageSize, total)
    label =
      from <= total
        ? `${from.toLocaleString()}–${to.toLocaleString()} of ${total.toLocaleString()}`
        : `Page ${page}`
  } else if (total == null) {
    label = `Page ${page}`
  }

  return {
    hasNext: hasMore && !isPlaceholderData,
    hasPrevious: page > 1,
    onNext: () => onPageChange(page + 1),
    // Clamp so a stale URL like ?page=99 steps back into range in one click.
    onPrevious: () =>
      onPageChange(Math.max(1, Math.min(page - 1, lastPage ?? page - 1))),
    label,
    loading: isFetching,
  }
}

interface CursorPaginationOptions {
  /** Cursor for the page after the current one, from the current response. Falsy means no more pages. */
  nextCursor?: string | null
  /** From the query. While true, `nextCursor` belongs to the previous page and is ignored. */
  isPlaceholderData?: boolean
  /** From the query. Marks the control busy. */
  isFetching?: boolean
  /** Text between the controls. Cursor APIs usually have no total, so this is optional. */
  label?: React.ReactNode
}

interface CursorState {
  cursor: string | undefined
  /** Cursors of the pages before this one. `undefined` entries are the first page. */
  history: Array<string | undefined>
}

interface CursorPagination {
  /** Cursor to send with the query. `undefined` on the first page. */
  cursor: string | undefined
  /** Spread onto `<Pagination />`. */
  paginationProps: PaginationState
  /** Back to the first page. Call when filters, search or sort change. */
  reset: () => void
}

/**
 * Cursor pagination with a previous-page history.
 *
 *      const { cursor, paginationProps, reset } = useCursorPagination({
 *        nextCursor: data?.nextCursor,
 *        isPlaceholderData,
 *        isFetching,
 *      })
 *      const { data } = useQuery({
 *        ...trpc.services.list.queryOptions({ cursor, ...filters }),
 *        placeholderData: keepPreviousData,
 *      })
 */
function useCursorPagination({
  nextCursor,
  isPlaceholderData = false,
  isFetching = false,
  label,
}: CursorPaginationOptions): CursorPagination {
  const [state, setState] = React.useState<CursorState>({
    cursor: undefined,
    history: [],
  })

  const canGoNext = Boolean(nextCursor) && !isPlaceholderData

  const onNext = React.useCallback(() => {
    if (!nextCursor || isPlaceholderData) return
    setState((current) => ({
      cursor: nextCursor,
      history: [...current.history, current.cursor],
    }))
  }, [nextCursor, isPlaceholderData])

  const onPrevious = React.useCallback(() => {
    setState((current) =>
      current.history.length === 0
        ? current
        : {
            cursor: current.history[current.history.length - 1],
            history: current.history.slice(0, -1),
          }
    )
  }, [])

  const reset = React.useCallback(() => {
    setState({ cursor: undefined, history: [] })
  }, [])

  return {
    cursor: state.cursor,
    reset,
    paginationProps: {
      hasNext: canGoNext,
      hasPrevious: state.history.length > 0,
      onNext,
      onPrevious,
      label,
      loading: isFetching,
    },
  }
}

export { getPagePaginationProps, useCursorPagination }
export type {
  CursorPagination,
  CursorPaginationOptions,
  PagePaginationOptions,
  PaginationState,
}
