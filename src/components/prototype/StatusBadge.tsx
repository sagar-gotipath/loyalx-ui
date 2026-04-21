import { cn } from '@/lib/utils'

type Status =
  | 'Draft'
  | 'Active'
  | 'Paused'
  | 'Archived'
  | 'Failed'
  | 'Pending'
  | 'Completed'
  | 'Cancelled'
  | 'Success'
  | 'Approved'
  | 'Rejected'
  | 'Revoked'
  | 'Available'
  | 'Assigned'
  | 'Redeemed'
  | 'Expired'
  | 'Published'
  | 'Inactive'
  | string

const STATUS_MAP: Record<string, string> = {
  // Positive / active
  Active: 'bg-[var(--color-status-active-bg)] text-[var(--color-status-active-fg)]',
  Completed: 'bg-[var(--color-status-active-bg)] text-[var(--color-status-active-fg)]',
  Success: 'bg-[var(--color-status-active-bg)] text-[var(--color-status-active-fg)]',
  Approved: 'bg-[var(--color-status-active-bg)] text-[var(--color-status-active-fg)]',
  Published: 'bg-[var(--color-status-active-bg)] text-[var(--color-status-active-fg)]',
  Redeemed: 'bg-[var(--color-status-active-bg)] text-[var(--color-status-active-fg)]',

  // Neutral / draft
  Draft: 'bg-[var(--color-status-draft-bg)] text-[var(--color-status-draft-fg)]',
  Available: 'bg-[var(--color-status-draft-bg)] text-[var(--color-status-draft-fg)]',

  // Warning / in-progress
  Paused: 'bg-[var(--color-status-paused-bg)] text-[var(--color-status-paused-fg)]',
  Pending: 'bg-[var(--color-status-paused-bg)] text-[var(--color-status-paused-fg)]',
  Assigned: 'bg-[var(--color-status-paused-bg)] text-[var(--color-status-paused-fg)]',

  // Negative / failed
  Failed: 'bg-[var(--color-status-failed-bg)] text-[var(--color-status-failed-fg)]',
  Cancelled: 'bg-[var(--color-status-failed-bg)] text-[var(--color-status-failed-fg)]',
  Rejected: 'bg-[var(--color-status-failed-bg)] text-[var(--color-status-failed-fg)]',
  Revoked: 'bg-[var(--color-status-failed-bg)] text-[var(--color-status-failed-fg)]',

  // Muted / archived
  Archived: 'bg-[var(--color-status-archived-bg)] text-[var(--color-status-archived-fg)]',
  Expired: 'bg-[var(--color-status-archived-bg)] text-[var(--color-status-archived-fg)]',
  Inactive: 'bg-[var(--color-status-archived-bg)] text-[var(--color-status-archived-fg)]',
}

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const variant = STATUS_MAP[status] ?? STATUS_MAP.Draft
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        variant,
        className
      )}
    >
      {status}
    </span>
  )
}
