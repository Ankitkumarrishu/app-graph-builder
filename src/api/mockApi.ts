import type { App, GraphResponse, NodeStatus } from '@/types'

const LATENCY_MS = 600
const ERROR_CHANCE = 0.1

const APPS: App[] = [
  { id: '1', name: 'supertokens-golang' },
  { id: '2', name: 'supertokens-java' },
  { id: '3', name: 'supertokens-python' },
  { id: '4', name: 'supertokens-ruby' },
  { id: '5', name: 'supertokens-go' },
]

const STATUSES: NodeStatus[] = ['Healthy', 'Degraded', 'Down']

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function maybeThrow(): void {
  if (Math.random() < ERROR_CHANCE) {
    throw new Error('Mock API error: request failed unexpectedly')
  }
}

function buildGraph(appId: string): GraphResponse {
  const index = Number.parseInt(appId, 10) - 1
  const offsetX = index * 40
  const offsetY = index * 30

  return {
    nodes: [
      {
        id: `${appId}-api`,
        type: 'serviceNode',
        position: { x: 100 + offsetX, y: 80 + offsetY },
        data: {
          label: 'API Gateway',
          status: STATUSES[index % STATUSES.length] ?? 'Healthy',
          cpu: 35 + index * 8,
          description: 'Handles incoming HTTP requests and routes traffic to downstream services.',
        },
      },
      {
        id: `${appId}-auth`,
        type: 'serviceNode',
        position: { x: 400 + offsetX, y: 40 + offsetY },
        data: {
          label: 'Auth Service',
          status: STATUSES[(index + 1) % STATUSES.length] ?? 'Healthy',
          cpu: 52 + index * 5,
          description: 'Manages authentication sessions, token validation, and user identity.',
        },
      },
      {
        id: `${appId}-db`,
        type: 'serviceNode',
        position: { x: 400 + offsetX, y: 220 + offsetY },
        data: {
          label: 'Database',
          status: STATUSES[(index + 2) % STATUSES.length] ?? 'Healthy',
          cpu: 28 + index * 6,
          description: 'Persistent storage layer for user records and session metadata.',
        },
      },
      {
        id: `${appId}-worker`,
        type: 'serviceNode',
        position: { x: 700 + offsetX, y: 130 + offsetY },
        data: {
          label: 'Background Worker',
          status: STATUSES[index % STATUSES.length] ?? 'Healthy',
          cpu: 41 + index * 4,
          description: 'Processes async jobs such as email delivery and token cleanup.',
        },
      },
    ],
    edges: [
      { id: `${appId}-e1`, source: `${appId}-api`, target: `${appId}-auth` },
      { id: `${appId}-e2`, source: `${appId}-api`, target: `${appId}-db` },
      { id: `${appId}-e3`, source: `${appId}-auth`, target: `${appId}-worker` },
    ],
  }
}

export async function fetchApps(): Promise<App[]> {
  await delay(LATENCY_MS)
  maybeThrow()
  return APPS
}

export async function fetchGraph(appId: string): Promise<GraphResponse> {
  await delay(LATENCY_MS)
  maybeThrow()

  const app = APPS.find((item) => item.id === appId)
  if (!app) {
    throw new Error(`App not found: ${appId}`)
  }

  return buildGraph(appId)
}
