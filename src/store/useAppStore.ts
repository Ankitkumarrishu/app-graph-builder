import { create } from 'zustand'
import type { AppStore } from '@/types'

export const useAppStore = create<AppStore>((set) => ({
  selectedAppId: null,
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',

  setSelectedAppId: (id) =>
    set({
      selectedAppId: id,
      selectedNodeId: null,
    }),

  setSelectedNodeId: (id) => set({ selectedNodeId: id }),

  setMobilePanelOpen: (open) => set({ isMobilePanelOpen: open }),

  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),

  toggleMobilePanel: () =>
    set((state) => ({ isMobilePanelOpen: !state.isMobilePanelOpen })),
}))

export const selectSelectedAppId = (state: AppStore) => state.selectedAppId
export const selectSelectedNodeId = (state: AppStore) => state.selectedNodeId
export const selectIsMobilePanelOpen = (state: AppStore) => state.isMobilePanelOpen
export const selectActiveInspectorTab = (state: AppStore) => state.activeInspectorTab

export const selectSetSelectedAppId = (state: AppStore) => state.setSelectedAppId
export const selectSetSelectedNodeId = (state: AppStore) => state.setSelectedNodeId
export const selectSetMobilePanelOpen = (state: AppStore) => state.setMobilePanelOpen
export const selectSetActiveInspectorTab = (state: AppStore) => state.setActiveInspectorTab
export const selectToggleMobilePanel = (state: AppStore) => state.toggleMobilePanel
