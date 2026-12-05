import { create } from "zustand"
import loginService from "../services/login"
import blogService from "../services/blogs"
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

export const useUserValue = () => useUserStore(state => state.user)
export const useUserActions = () => useUserStore(state => state.actions)