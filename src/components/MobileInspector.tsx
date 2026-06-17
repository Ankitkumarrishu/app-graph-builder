import { AppList } from '@/components/AppList'
import { NodeInspector } from '@/components/NodeInspector'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import {
  selectIsMobilePanelOpen,
  selectSetMobilePanelOpen,
  useAppStore,
} from '@/store/useAppStore'

export function MobileInspector() {
  const isOpen = useAppStore(selectIsMobilePanelOpen)
  const setMobilePanelOpen = useAppStore(selectSetMobilePanelOpen)

  return (
    <Sheet open={isOpen} onOpenChange={setMobilePanelOpen}>
      <SheetContent side="right" className="flex w-full flex-col p-0 sm:max-w-md">
        <SheetHeader className="border-b px-4 py-4 text-left">
          <SheetTitle>Inspector</SheetTitle>
        </SheetHeader>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <AppList />
          <Separator />
          <NodeInspector />
        </div>
      </SheetContent>
    </Sheet>
  )
}
