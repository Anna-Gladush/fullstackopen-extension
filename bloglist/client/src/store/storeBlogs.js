import { create } from "zustand"
import blogService from "../services/blogs"
import commentService from "../services/comments"
import { useNotificationStore } from "../store/storeNotification"

const useBlogStore = create((set, get) => ({
  blogs: [],
  actions: {
    initialize: async () => {
      await blogService
        .getAll()
        .then(blogs => {
          set(() => ({ blogs }))}
        )
    },
    createBlog: async newBlog => {
      await blogService
        .create(newBlog)
        .then(returnedBlog => {
          set(state => ({ blogs: state.blogs.concat(returnedBlog)}))
          useNotificationStore.getState().actions.setNotification(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`, "success")
        })
        .catch(err => useNotificationStore.getState().actions.setNotification(err.response.data.error, "error"))      
    },
    likeBlog: async id => {
      const blog = get().blogs.find(b => b.id === id)
      await blogService
        .update(id, {...blog, likes: blog.likes + 1})
        .then(updatedBlog => {
          set((state) => ({blogs: [...state.blogs, updatedBlog].sort((a, b) => b.likes - a.likes)}))
          useNotificationStore.getState().actions.setNotification(`You liked blog: ${updatedBlog.title}`, "success")
        })
        .catch(err => useNotificationStore.getState().actions.setNotification(err.response.data.error, "error"))
    },
    removeBlog: async id => {
      const blog = get().blogs.find(b => b.id === id)
      if (window.confirm(`Remove blog: ${blog.title}?`))
      await blogService
        .remove(id)
        .then(() => {
          set(state => ({ blogs: state.blogs.filter(b => b.id !== id).sort((a, b) => b.likes - a.likes)}))
          useNotificationStore.getState().actions.setNotification(`Blog ${blog.title} is successfully removed`, "success");
        })
        .catch(err => useNotificationStore.getState().actions.setNotification(err.response.data.error, "error"))
    },
    comment: async (id, content) => {
      await commentService
        .leaveAComment(id, content)
        .then(b => {
          set((state) => ({ blogs: state.blogs.map(currBlog => currBlog.id === id ? b : currBlog )}))
        })
    }
  }
}))

export const useBlogList = () => useBlogStore(state => state.blogs)
export const useBlogActions = () => useBlogStore(state => state.actions)