import { create } from "zustand"
import loginService from "../services/login"
import blogService from "../services/blogs"
import userService from "../services/users"
import { useNotificationStore } from "./storeNotification"

const useUserStore = create((set, get) => ({
  user: null,
  actions: {
    login: (username, password) => {
      loginService
        .login({username, password})
        .then(user => {
          window.localStorage.setItem("loggedBlogUser", JSON.stringify(user));
          blogService.setToken(user)
          set(() => ({ user }))
          useNotificationStore.getState().actions.setNotification(`Successfully logged in as ${username}`, "success")
        })
        .catch(() => useNotificationStore.getState().actions.setNotification("Wrong credentials", "error"))
    },
    logout: () => {
      window.localStorage.removeItem("loggedBlogUser");
      const name = get().user.username
      blogService.setToken(null);
      set(() => ({ user: null }))
      useNotificationStore.getState().actions.setNotification(`${name} successfully logged out`, "success");
    },
    userIsLoggedIn: () => {
      const loggedInUser = window.localStorage.getItem("loggedBlogUser");
      if (loggedInUser) {
        const user = JSON.parse(loggedInUser);
        set(() => ({user}));
        blogService.setToken(user.token);
      }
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