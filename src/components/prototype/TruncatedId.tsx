import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

interface TruncatedIdProps {
  id: string
  length?: number
  className?: string
  showCopy?: boolean
}

export function TruncatedId({ id, length = 8, className, showCopy = true }: TruncatedIdProps) {
  const [copied, setCopied] = useState(false)
  const truncated = id.length > length ? `${id.slice(0, length)}…` : id

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation()
    await navigator.clipboard.writeText(id)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={showCopy ? handleCopy : undefined}
          className={cn(
            'inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors',
            showCopy && 'cursor-pointer',
            className
          )}
        >
          {truncated}
          {showCopy &&
            (copied ? (
              <Check className="size-3 text-success" />
            ) : (
              <Copy className="size-3 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity" />
            ))}
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <span className="font-mono text-xs">{id}</span>
        {showCopy && <span className="block text-[10px] mt-0.5 opacity-70">Click to copy</span>}
      </TooltipContent>
    </Tooltip>
  )
}
