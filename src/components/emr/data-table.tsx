import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * The dense register table the EMR preview is built from.
 *
 * Its chrome is lifted from the shipped EMR's register — a fixed-layout grid, an
 * uppercase sticky header, one hairline rule per row, a hover tint and a footer
 * strip — because a visitor who clicks through to /demo has to be looking at the
 * product, not at an approximation of it. It renders whatever columns it is
 * handed: nothing here knows what a record is, so the patient register, an order
 * queue and an invoice list all share one implementation.
 */

export type DataTableAlign = 'left' | 'center' | 'right'

/**
 * Cell metrics, one per shipped screen that owns a table.
 *
 * `compact` is the register grid the preview is built on. `roomy` is the
 * encounters list's own metrics. `ledger` is the pharmacy lists' metrics — the
 * px-4/py-3.5 header over px-4/py-4 body cells every pharmacy table in the
 * shipped app prints. They are visibly different screens built from the same
 * table, so the padding lives here rather than in a column.
 */
export type DataTableDensity = 'compact' | 'roomy' | 'ledger'

const CELL_METRICS: Record<DataTableDensity, { th: string; td: string }> = {
  compact: {
    th: 'border-b border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-[11px] leading-none font-semibold tracking-[0.04em] text-[#475569]',
    td: 'border-b border-[#f1f5f9] bg-white px-3 py-1.5 text-[12px] leading-[1.4] font-normal text-[#374151] hover:bg-[#f8fafc]',
  },
  roomy: {
    th: 'border-b border-slate-200 bg-slate-50/80 py-2.5 pr-5 pl-6 text-[10px] font-bold tracking-widest text-slate-400',
    td: 'border-b border-slate-100 bg-white py-4 pr-5 pl-6 text-xs font-normal text-slate-600 hover:bg-slate-50/70',
  },
  ledger: {
    th: 'border-b border-slate-200 bg-slate-50 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500',
    td: 'border-b border-slate-100 bg-white px-4 py-4 text-xs font-normal text-slate-600 hover:bg-slate-50/70',
  },
}

export type DataTableColumn<T> = {
  /** Identity of the column, and its React key. */
  key: string
  header: ReactNode
  /** Width in px. The grid is fixed-layout, so these decide how wide it scrolls. */
  width?: number
  align?: DataTableAlign
  /** Applied to the header cell and to every body cell in the column. */
  className?: string
  render: (row: T, index: number) => ReactNode
}

export type DataTableFooter = {
  /** Left of the footer strip: the row actions a desk offers. */
  leading?: ReactNode
  /** Below the footer strip: pagination, or anything else that follows it. */
  trailing?: ReactNode
}

export type DataTablePagination = {
  page: number
  pageCount: number
  /** First row on the page, 1-based. */
  from: number
  /** Last row on the page, 1-based. */
  to: number
  total: number
  onPageChange: (page: number) => void
}

export type DataTableProps<T> = {
  columns: DataTableColumn<T>[]
  rows: readonly T[]
  rowKey: (row: T) => string
  footer?: DataTableFooter
  emptyMessage?: ReactNode
  className?: string
  density?: DataTableDensity
  /**
   * Opt-in left-edge rail: return the background class for a row's accent, or
   * undefined to give it none. The bar is pinned to the first cell rather than
   * drawn as a border on it, so it occupies the cell's own leading padding and
   * leaves the padding — and therefore the column width — untouched. Off unless
   * a screen passes it, so tables that do not want a rail get none.
   */
  rowAccent?: (row: T) => string | undefined
  onRowClick?: (row: T) => void
}

const ALIGN: Record<DataTableAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  footer,
  emptyMessage = 'No records.',
  className,
  density = 'compact',
  rowAccent,
  onRowClick,
}: DataTableProps<T>) {
  const metrics = CELL_METRICS[density]
  return (
    <div
      className={cn(
        'w-full overflow-x-auto rounded-lg border border-[#e2e8f0] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] max-md:rounded-none max-md:border-0 max-md:shadow-none',
        className,
      )}
    >
      <table className="w-full min-w-[600px] table-fixed border-collapse">
        {columns.some((column) => column.width) ? (
          <colgroup>
            {columns.map((column) => (
              <col key={column.key} style={column.width ? { width: column.width } : undefined} />
            ))}
          </colgroup>
        ) : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  'sticky top-0 z-10 align-middle whitespace-nowrap uppercase select-none',
                  metrics.th,
                  ALIGN[column.align ?? 'left'],
                  column.className,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="bg-white px-3.5 py-8 text-center align-middle text-[12px] text-[#9ca3af]"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, index) => {
              const accent = rowAccent?.(row)
              return (
                <tr
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    'transition-colors duration-[120ms]',
                    onRowClick && 'cursor-pointer',
                  )}
                >
                  {columns.map((column, columnIndex) => {
                    const leading = columnIndex === 0 && accent !== undefined
                    return (
                      <td
                        key={column.key}
                        className={cn(
                          'align-middle transition-colors duration-[120ms]',
                          metrics.td,
                          ALIGN[column.align ?? 'left'],
                          column.className,
                          leading && 'relative',
                        )}
                      >
                        {leading ? (
                          <span
                            aria-hidden="true"
                            data-slot="row-accent"
                            className={cn(
                              'pointer-events-none absolute inset-y-0 left-0 w-1',
                              accent,
                            )}
                          />
                        ) : null}
                        {column.render(row, index)}
                      </td>
                    )
                  })}
                </tr>
              )
            })
          )}
        </tbody>
      </table>

      {footer?.leading ? (
        <div className="flex flex-wrap items-center gap-2 border-t border-[#f1f5f9] bg-[#fafbfc] px-3 py-2">
          {footer.leading}
        </div>
      ) : null}
      {footer?.trailing}
    </div>
  )
}

/* Page numbers, first and last always shown, the two either side of the current
   page, and an ellipsis for anything skipped. A gap of exactly one number is
   filled in rather than elided, which is what the shipped register does. */
function visiblePages(page: number, pageCount: number): (number | 'gap')[] {
  const delta = 2
  const pages: (number | 'gap')[] = []
  let previous: number | undefined

  for (let next = 1; next <= pageCount; next += 1) {
    if (next !== 1 && next !== pageCount && (next < page - delta || next > page + delta)) {
      continue
    }
    if (previous !== undefined) {
      if (next - previous === 2) pages.push(previous + 1)
      else if (next - previous !== 1) pages.push('gap')
    }
    pages.push(next)
    previous = next
  }

  return pages
}

export function TablePagination({
  page,
  pageCount,
  from,
  to,
  total,
  onPageChange,
}: DataTablePagination) {
  if (pageCount <= 1 || total === 0) return null

  const step = (delta: number) => onPageChange(page + delta)
  const box =
    'relative inline-flex min-h-[44px] min-w-[32px] shrink-0 items-center justify-center rounded-md border px-1.5 py-1.5 text-xs font-medium transition-colors sm:min-h-[36px] sm:min-w-[36px] sm:px-2'

  return (
    <div className="flex w-full flex-col items-center justify-between gap-2 border-t border-gray-200 bg-white px-2 py-3 sm:flex-row sm:gap-0 sm:px-6">
      <div className="flex w-full flex-col items-center gap-2 text-xs text-gray-700 sm:w-auto sm:flex-row sm:gap-4 sm:text-sm">
        <span className="truncate text-center text-[10px] sm:text-left sm:text-sm">
          {from}-{to} of {total}
        </span>
      </div>

      <div className="flex w-full items-center justify-center gap-0.5 overflow-x-auto sm:w-auto sm:justify-start">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={page === 1}
          aria-label="Previous page"
          className={cn(
            box,
            'border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50',
          )}
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {visiblePages(page, pageCount).map((entry, index) =>
          entry === 'gap' ? (
            <span
              key={`gap-${index}`}
              className="flex min-h-[44px] shrink-0 items-center px-1.5 py-1.5 text-xs text-gray-500 sm:min-h-[36px] sm:px-2"
            >
              ...
            </span>
          ) : (
            <button
              key={entry}
              type="button"
              onClick={() => onPageChange(entry)}
              aria-current={entry === page ? 'page' : undefined}
              className={cn(
                box,
                entry === page
                  ? 'border-blue-500 bg-blue-50 text-blue-600'
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
              )}
            >
              {entry}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => step(1)}
          disabled={page === pageCount}
          aria-label="Next page"
          className={cn(
            box,
            'border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50',
          )}
        >
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function TableAction({
  children,
  onClick,
  variant = 'primary',
}: {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex cursor-pointer items-center gap-[5px] rounded-md px-2 py-1 text-[12px] font-medium transition-all duration-[120ms] active:scale-[0.97]',
        variant === 'primary'
          ? 'text-[#3b82f6] hover:bg-[#eff6ff] hover:text-[#2563eb]'
          : 'border border-[#e5e7eb] bg-white text-[#6b7280] hover:border-[#d1d5db] hover:bg-[#f9fafb] hover:text-[#374151]',
      )}
    >
      {children}
    </button>
  )
}

/* First and last initial of the name, two characters when there is only one
   word, and NA when there is no name at all — the register has to render
   something in every cell. */
function initials(name: string) {
  const words = name.trim().split(/\s+/)
  if (words.length >= 2) return `${words[0].charAt(0)}${words[words.length - 1].charAt(0)}`.toUpperCase()
  if (words.length === 1 && words[0].length > 0) return words[0].slice(0, 2).toUpperCase()
  return 'NA'
}

export function InitialsAvatar({
  name,
  imageUrl,
  size = 24,
  badge,
}: {
  name: string
  /** Portrait to render instead of the initials. Falls back to them when absent. */
  imageUrl?: string
  size?: number
  /** Marker pinned to the lower-right corner, e.g. the scheme a row is covered by. */
  badge?: { letter: string; className: string; title: string }
}) {
  return (
    <span className="relative inline-flex">
      <span
        title={name}
        className="relative flex items-center justify-center overflow-hidden rounded-full bg-gray-200 font-medium text-gray-600"
        style={{ width: size, height: size, fontSize: size * 0.4 }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            width={size}
            height={size}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          initials(name)
        )}
      </span>
      {badge ? (
        <span
          title={badge.title}
          className={cn(
            'absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white text-[8px] leading-none font-bold text-white shadow-sm',
            badge.className,
          )}
        >
          {badge.letter}
        </span>
      ) : null}
    </span>
  )
}