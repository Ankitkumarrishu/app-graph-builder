import { AlertCircle, Check, Loader2 } from 'lucide-react'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useApps } from '@/hooks/useApps'
import { cn } from '@/lib/utils'
import {
  selectSelectedAppId,
  selectSetSelectedAppId,
  useAppStore,
} from '@/store/useAppStore'

export function AppList() {
  const { data: apps, isLoading, isError, error, refetch } = useApps()
  const selectedAppId = useAppStore(selectSelectedAppId)
  const setSelectedAppId = useAppStore(selectSetSelectedAppId)

  useEffect(() => {
    if (apps && apps.length > 0 && selectedAppId === null) {
      setSelectedAppId(apps[0]?.id ?? null)
    }
  }, [apps, selectedAppId, setSelectedAppId])

  return (
    <Card className="rounded-none border-0 border-b bg-transparent shadow-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Applications</CardTitle>
        <CardDescription>Select an app to load its dependency graph</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 pb-4">
        {isLoading && (
          <div className="flex items-center gap-2 py-4 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading apps...
          </div>
        )}

        {isError && (
          <div className="space-y-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
            <div className="flex items-start gap-2 text-sm text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error instanceof Error ? error.message : 'Failed to load apps'}</span>
            </div>
            <Button variant="outline" size="sm" onClick={() => void refetch()}>
              Retry
            </Button>
          </div>
        )}

        {apps?.map((app) => {
          const isSelected = app.id === selectedAppId

          return (
            <button
              key={app.id}
              type="button"
              onClick={() => setSelectedAppId(app.id)}
              className={cn(
                'flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition-colors',
                isSelected
                  ? 'border-primary/50 bg-primary/10 text-foreground'
                  : 'border-border bg-card/50 text-muted-foreground hover:border-accent hover:bg-accent/40 hover:text-foreground',
              )}
            >
              <span className="font-medium">{app.name}</span>
              {isSelected && <Check className="h-4 w-4 text-primary" />}
            </button>
          )
        })}
      </CardContent>
    </Card>
  )
}
