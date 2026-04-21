import { Upload, FileText, Image as ImageIcon, X } from 'lucide-react'
import type { FileRef } from '@/stores/auth-store'

interface FileUploadProps {
  label: string
  hint?: string
  mockFileName: string
  mockFileType?: string
  value: FileRef | undefined
  onChange: (file: FileRef | undefined) => void
  required?: boolean
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function mockSize(): number {
  // 800 KB – 2.4 MB range
  return Math.floor(800_000 + Math.random() * 1_600_000)
}

export function FileUpload({
  label,
  hint,
  mockFileName,
  mockFileType,
  value,
  onChange,
  required,
}: FileUploadProps) {
  const inferredType =
    mockFileType ??
    (mockFileName.toLowerCase().endsWith('.pdf')
      ? 'application/pdf'
      : mockFileName.toLowerCase().endsWith('.png')
        ? 'image/png'
        : 'image/jpeg')
  const isImage = inferredType.startsWith('image/')
  const FileIcon = isImage ? ImageIcon : FileText

  function handleClick() {
    onChange({ name: mockFileName, size: mockSize(), type: inferredType, dataUrl: '' })
  }

  function handleRemove(e: React.MouseEvent) {
    e.stopPropagation()
    onChange(undefined)
  }

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </label>

      {value ? (
        <div className="flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2.5">
          <div className="size-9 rounded-md bg-muted flex items-center justify-center shrink-0">
            <FileIcon className="size-4 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{value.name}</p>
            <p className="text-xs text-muted-foreground tabular-nums">
              {formatSize(value.size)} · Uploaded
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="shrink-0 size-7 rounded-md hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label={`Remove ${value.name}`}
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="w-full flex flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-foreground/25 bg-card hover:bg-muted/50 hover:border-foreground/50 px-4 py-5 text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
        >
          <div className="size-9 rounded-md bg-muted flex items-center justify-center">
            <Upload className="size-4 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium mt-1">Click to upload</p>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </button>
      )}
    </div>
  )
}
