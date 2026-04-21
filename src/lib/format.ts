import { format, formatDistanceToNow, parseISO } from 'date-fns'

export function formatDate(iso: string): string {
  return format(parseISO(iso), 'MMM d, yyyy')
}

export function formatDateTime(iso: string): string {
  return format(parseISO(iso), 'MMM d, yyyy · h:mm a')
}

export function formatRelative(iso: string): string {
  return formatDistanceToNow(parseISO(iso), { addSuffix: true })
}

export function formatPoints(n: number): string {
  return n.toLocaleString('en-US')
}

export function formatSignedPoints(n: number): string {
  if (n > 0) return `+${n.toLocaleString('en-US')}`
  return n.toLocaleString('en-US')
}

export function formatBDT(n: number): string {
  return `৳${n.toLocaleString('en-BD')}`
}
