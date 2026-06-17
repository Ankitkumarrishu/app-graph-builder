import { Handle, Position, type Node, type NodeProps } from '@xyflow/react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { NodeData, NodeStatus } from '@/types'

export type ServiceNodeType = Node<NodeData, 'serviceNode'>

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

export function ServiceNode({ data, selected }: NodeProps<ServiceNodeType>) {
  return (
    <div
      className={cn(
        'min-w-[180px] rounded-lg border bg-card px-4 py-3 shadow-md transition-shadow',
        selected ? 'border-primary ring-2 ring-primary/40' : 'border-border',
      )}
    >
      <Handle type="target" position={Position.Left} className="!bg-muted-foreground" />
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-foreground">{data.label}</span>
          <Badge variant={statusVariant(data.status)}>{data.status}</Badge>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2">{data.description}</p>
        <div className="text-xs font-medium text-muted-foreground">CPU: {data.cpu}%</div>
      </div>
      <Handle type="source" position={Position.Right} className="!bg-muted-foreground" />
    </div>
  )
}
