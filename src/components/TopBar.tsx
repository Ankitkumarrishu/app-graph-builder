import { useReactFlow } from '@xyflow/react'
import { Maximize2, PanelRightOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { selectToggleMobilePanel, useAppStore } from '@/store/useAppStore'

export function TopBar() {
  const toggleMobilePanel = useAppStore(selectToggleMobilePanel)
  const { fitView } = useReactFlow()

  const handleFitView = () => {
    fitView({ padding: 0.2, duration: 300 })
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b bg-card/80 px-4 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <span className="text-xs font-bold">AG</span>
        </div>
        <div>
          <h1 className="text-sm font-semibold leading-none">App Graph Builder</h1>
          <p className="mt-0.5 text-xs text-muted-foreground">Service dependency visualization</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleFitView}>
          <Maximize2 className="h-4 w-4" />
          Fit View
        </Button>
        <Button variant="outline" size="icon" className="lg:hidden" onClick={toggleMobilePanel}>
          <PanelRightOpen className="h-4 w-4" />
          <span className="sr-only">Toggle inspector panel</span>
        </Button>
      </div>
    </header>
  )
}
