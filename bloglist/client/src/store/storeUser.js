import { create } from "zustand"
import loginService from "../services/persistentUser"
import userService from "../services/users"
import { useNotificationStore } from "./storeNotification"

const useUserStore = create((set, get) => ({
  user: null,
  actions: {
    login: (username, password) => {
      loginService
        .saveUser({username, password})
        .then(user => {
          set(() => ({ user }))
          useNotificationStore.getState().actions.setNotification(`Successfully logged in as ${username}`, "success")
        })
        .catch(() => useNotificationStore.getState().actions.setNotification("Wrong credentials", "error"))
    },
    logout: () => {
      loginService.removeUser()
      const name = get().user.username
      set(() => ({ user: null }))
      useNotificationStore.getState().actions.setNotification(`${name} successfully logged out`, "success");
    },
    userIsLoggedIn: () => {
      const user = loginService.getUser()
      set(() => ({user}));
    }
  }
}))

const useUserListStore = create((set) => ({
  users: [],
  initialize: async () => {
    await userService.getAll()
      .then(list => { 
      console.log(list)
      set(() => ({ users: list}))
      })
      .catch(err => useNotificationStore.getState().actions.setNotification(err))}
}))

export const useUserValue = () => useUserStore(state => state.user)
export const useUserActions = () => useUserStore(state => state.actions)
export const useUserList = () => useUserListStore(state => state.users)
export const useGetUserList = () => useUserListStore(state => state.initialize)