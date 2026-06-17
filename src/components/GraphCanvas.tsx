import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Edge,
  type Node,
  type OnSelectionChangeParams,
} from '@xyflow/react'
import { BackgroundVariant } from '@xyflow/react'
import { Loader2 } from 'lucide-react'
import { useCallback, useEffect } from 'react'
import { nodeTypes } from '@/components/nodeTypes'
import { Button } from '@/components/ui/button'
import { useGraph } from '@/hooks/useGraph'
import {
  selectSelectedAppId,
  selectSelectedNodeId,
  selectSetSelectedNodeId,
  useAppStore,
} from '@/store/useAppStore'
import type { NodeData } from '@/types'

function toFlowNodes(nodes: Node<NodeData>[]): Node<NodeData>[] {
  return nodes.map((node) => ({
    ...node,
    data: { ...node.data },
  }))
}

export function GraphCanvas() {
  const selectedAppId = useAppStore(selectSelectedAppId)
  const selectedNodeId = useAppStore(selectSelectedNodeId)
  const setSelectedNodeId = useAppStore(selectSetSelectedNodeId)
  const { data, isLoading, isError, error, refetch, isFetching } = useGraph(selectedAppId)
  const { fitView } = useReactFlow()

  const [nodes, setNodes, onNodesChange] = useNodesState<Node<NodeData>>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])

  useEffect(() => {
    if (!data) {
      return
    }

    setNodes(toFlowNodes(data.nodes as Node<NodeData>[]))
    setEdges(data.edges)

    requestAnimationFrame(() => {
      fitView({ padding: 0.2, duration: 300 })
    })
  }, [data, setNodes, setEdges, fitView])

  useEffect(() => {
    setNodes((currentNodes) =>
      currentNodes.map((node) => ({
        ...node,
        selected: node.id === selectedNodeId,
      })),
    )
  }, [selectedNodeId, setNodes])

  const onSelectionChange = useCallback(
    ({ nodes: selectedNodes }: OnSelectionChangeParams) => {
      const nextId = selectedNodes[0]?.id ?? null
      setSelectedNodeId(nextId)
    },
    [setSelectedNodeId],
  )

  const handleNodesDelete = useCallback(() => {
    setSelectedNodeId(null)
  }, [setSelectedNodeId])

  if (!selectedAppId) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        Select an app to view its service graph
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="text-sm">Loading graph...</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-sm text-destructive">
          {error instanceof Error ? error.message : 'Failed to load graph'}
        </p>
        <Button variant="outline" size="sm" onClick={() => void refetch()}>
          Retry
        </Button>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full">
      {isFetching && !isLoading && (
        <div className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-xs text-muted-foreground shadow">
          <Loader2 className="h-3 w-3 animate-spin" />
          Refreshing...
        </div>
      )}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onSelectionChange={onSelectionChange}
        onNodesDelete={handleNodesDelete}
        nodeTypes={nodeTypes}
        deleteKeyCode={['Delete', 'Backspace']}
        fitView
        minZoom={0.2}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#334155" />
        <Controls className="!border-border !bg-card !shadow-md [&>button]:!border-border [&>button]:!bg-card [&>button]:!fill-foreground" />
        <MiniMap
          className="!border-border !bg-card"
          nodeColor="#64748b"
          maskColor="rgba(15, 23, 42, 0.75)"
        />
      </ReactFlow>
    </div>
  )
}
