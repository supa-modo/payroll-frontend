import { create } from "zustand";

interface UIState {
  sidebarCollapsed: boolean;
  isMobile: boolean;
  theme: "light" | "dark";

  // Actions
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setIsMobile: (isMobile: boolean) => void;
  setTheme: (theme: "light" | "dark") => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  isMobile: false,
  theme: "light",

  toggleSidebar: () => {
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
  },

  setSidebarCollapsed: (collapsed) => {
    set({ sidebarCollapsed: collapsed });
  },

  setIsMobile: (isMobile) => {
    set({ isMobile });
  },

  setTheme: (theme) => {
    set({ theme });
  },
}));
