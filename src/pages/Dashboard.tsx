import { AppList } from '@/components/AppList'
import { GraphCanvas } from '@/components/GraphCanvas'
import { LeftRail } from '@/components/LeftRail'
import { MobileInspector } from '@/components/MobileInspector'
import { NodeInspector } from '@/components/NodeInspector'
import { TopBar } from '@/components/TopBar'
import { Separator } from '@/components/ui/separator'

export function Dashboard() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <TopBar />

      <div className="flex min-h-0 flex-1">
        <LeftRail />

        <main className="relative min-w-0 flex-1 bg-[#0b1220]">
          <GraphCanvas />
        </main>

        <aside className="hidden w-80 shrink-0 flex-col border-l bg-card/30 lg:flex">
          <AppList />
          <Separator />
          <NodeInspector />
        </aside>
      </div>

      <MobileInspector />
    </div>
  )
}
