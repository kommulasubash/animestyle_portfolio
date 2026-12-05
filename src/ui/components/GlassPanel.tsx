import { HTMLAttributes, forwardRef } from 'react'

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className = '', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`bg-black/60 backdrop-blur-md border border-white/10 shadow-xl shadow-black/50 ${className}`}
        {...props}
      >
        {children}
      </div>
    )
  }
)

GlassPanel.displayName = 'GlassPanel'
