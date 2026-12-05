import { create } from "zustand"

export const useNotificationStore = create((set) => ({
  notification: {
    message: null,
    type: null
  },
  actions: {
    setNotification: async (message, type) => {
      set(() => ({ notification: {message, type} }))
      await new Promise(res => setTimeout(res, 5000))
      set (() => ({ notification: {
        message: null,
        type: null
      }
    }))
    }
  }
}))

export const useNotificationMessage = () => useNotificationStore(state => state.notification)

export const useNotificationActions = () => useNotificationStore(state => state.actions)