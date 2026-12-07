import blogService from "../services/blogs"
const baseUrl = "/api/login";

const saveUser = async (credentials) => {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(credentials)
  });

  const user = await response.json()
  window.localStorage.setItem("loggedBlogUser", JSON.stringify(user));
  blogService.setToken(user)
  return user;
};

const removeUser = () => {
  window.localStorage.removeItem("loggedBlogUser");
  blogService.setToken(null);
}

const getUser = () => {
  const loggedInUser = window.localStorage.getItem("loggedBlogUser");
  let user = null
  if (loggedInUser) {
    user = JSON.parse(loggedInUser);
    blogService.setToken(user.token);
  }
  return user
}

export default { saveUser, removeUser, getUser };
