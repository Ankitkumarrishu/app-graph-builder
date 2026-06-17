import { useReactFlow } from '@xyflow/react'
import { AlertCircle } from 'lucide-react'
import { useCallback } from 'react'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import {
  selectActiveInspectorTab,
  selectSelectedNodeId,
  selectSetActiveInspectorTab,
  useAppStore,
} from '@/store/useAppStore'
import type { NodeData, NodeStatus } from '@/types'

function statusVariant(status: NodeStatus): 'healthy' | 'degraded' | 'down' {
  switch (status) {
    case 'Healthy':
      return 'healthy'
    case 'Degraded':
      return 'degraded'
    case 'Down':
      return 'down'
  }
}

export function NodeInspector() {
  const selectedNodeId = useAppStore(selectSelectedNodeId)
  const activeTab = useAppStore(selectActiveInspectorTab)
  const setActiveInspectorTab = useAppStore(selectSetActiveInspectorTab)
  const { getNode, setNodes } = useReactFlow()

  const node = selectedNodeId ? getNode(selectedNodeId) : undefined
  const data: NodeData | undefined =
    node?.data &&
    typeof node.data === 'object' &&
    'label' in node.data &&
    'status' in node.data &&
    'cpu' in node.data &&
    'description' in node.data
      ? (node.data as NodeData)
      : undefined

  const updateNodeData = useCallback(
    (partial: Partial<NodeData>) => {
      if (!selectedNodeId) {
        return
      }

      setNodes((currentNodes) =>
        currentNodes.map((currentNode) =>
          currentNode.id === selectedNodeId
            ? {
                ...currentNode,
                data: {
                  ...(currentNode.data as NodeData),
                  ...partial,
                },
              }
            : currentNode,
        ),
      )
    },
    [selectedNodeId, setNodes],
  )

  if (!selectedNodeId || !data) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center text-sm text-muted-foreground">
        <AlertCircle className="h-5 w-5 opacity-60" />
        <p>Select a node on the canvas to inspect its configuration</p>
      </div>
    )
  }

  const clampCpu = (value: number): number => Math.min(100, Math.max(0, value))

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="border-b px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">Node Inspector</h3>
          <Badge variant={statusVariant(data.status)}>{data.status}</Badge>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">ID: {selectedNodeId}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <Tabs value={activeTab} onValueChange={setActiveInspectorTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="config">Config</TabsTrigger>
            <TabsTrigger value="runtime">Runtime</TabsTrigger>
          </TabsList>

          <TabsContent value="config" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="node-name">Node Name</Label>
              <Input
                id="node-name"
                value={data.label}
                onChange={(event) => updateNodeData({ label: event.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="node-description">Description</Label>
              <Textarea
                id="node-description"
                value={data.description}
                onChange={(event) => updateNodeData({ description: event.target.value })}
                rows={4}
              />
            </div>
          </TabsContent>

          <TabsContent value="runtime" className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>CPU Usage</Label>
                <span className="text-sm font-medium text-muted-foreground">{data.cpu}%</span>
              </div>
              <Slider
                value={[data.cpu]}
                min={0}
                max={100}
                step={1}
                onValueChange={(values) => {
                  const next = values[0]
                  if (next !== undefined) {
                    updateNodeData({ cpu: next })
                  }
                }}
              />
              <div className="space-y-2">
                <Label htmlFor="cpu-input">CPU (0–100)</Label>
                <Input
                  id="cpu-input"
                  type="number"
                  min={0}
                  max={100}
                  value={data.cpu}
                  onChange={(event) => {
                    const parsed = Number.parseInt(event.target.value, 10)
                    if (!Number.isNaN(parsed)) {
                      updateNodeData({ cpu: clampCpu(parsed) })
                    }
                  }}
                />
              </div>
            </div>
            <div className="rounded-lg border bg-muted/30 p-3 text-xs text-muted-foreground">
              Status is read-only in this mock environment. CPU and metadata changes sync to the
              canvas immediately.
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
