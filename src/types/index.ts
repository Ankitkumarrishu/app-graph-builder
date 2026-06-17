export type NodeStatus = 'Healthy' | 'Degraded' | 'Down'

export interface App {
  id: string
  name: string
}

export interface NodeData extends Record<string, unknown> {
  label: string
  status: NodeStatus
  cpu: number
  description: string
}

export interface GraphNode {
  id: string
  type: string
  position: { x: number; y: number }
  data: NodeData
}

export interface GraphEdge {
  id: string
  source: string
  target: string
}

export interface GraphResponse {
  nodes: GraphNode[]
  edges: GraphEdge[]
}

export interface StoreState {
  selectedAppId: string | null
  selectedNodeId: string | null
  isMobilePanelOpen: boolean
  activeInspectorTab: string
  setSelectedAppId: (id: string | null) => void
  setSelectedNodeId: (id: string | null) => void
  setMobilePanelOpen: (open: boolean) => void
  setActiveInspectorTab: (tab: string) => void
  toggleMobilePanel: () => void
}

export interface StoreActions {
  setSelectedAppId: (id: string | null) => void
  setSelectedNodeId: (id: string | null) => void
  setMobilePanelOpen: (open: boolean) => void
  setActiveInspectorTab: (tab: string) => void
  toggleMobilePanel: () => void
}

export type AppStore = StoreState
