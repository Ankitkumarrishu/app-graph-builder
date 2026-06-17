import { Code2, Database, Layers, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { icon: Code2, label: 'GitHub', active: false },
  { icon: Database, label: 'Database', active: false },
  { icon: Layers, label: 'Layers', active: true },
  { icon: Settings, label: 'Settings', active: false },
] as const

export function LeftRail() {
  return (
    <aside className="flex w-14 shrink-0 flex-col items-center gap-2 border-r bg-card/50 py-4">
      {navItems.map(({ icon: Icon, label, active }) => (
        <button
          key={label}
          type="button"
          title={label}
          aria-label={label}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
            active
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
          )}
        >
          <Icon className="h-5 w-5" />
        </button>
      ))}
    </aside>
  )
}
