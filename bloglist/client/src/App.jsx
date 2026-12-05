import { useState, useEffect } from "react";
import { Container, AppBar, Toolbar, Button } from "@mui/material";
import { useMatch, useNavigate, Routes, Route, Link } from "react-router-dom";

import Blogs from "./components/Blogs";
import Blog from "./components/Blog";
import blogService from "./services/blogs";
import Login from "./components/Login";
import loginService from "./services/login";
import CreateBlog from "./components/CreateBlog";
import Notification from "./components/Notification";
import ErrorBoundary from "./components/ErrorBoundary";
import { useNotificationActions, useNotificationMessage } from "./storeNotification";
const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { setNotification } = useNotificationActions()
  const { message } = useNotificationMessage()

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("loggedBlogUser", JSON.stringify(user));

      blogService.setToken(user.token);
      setUser(user);
      setNotification(`Successfully logged in as ${username}`, "success");
      setUsername("");
      setPassword("");
    } catch {
      setNotification("Wrong credentials", "error");
    }
    navigate("/");
  };

  const handleLogout = () => {
    window.localStorage.removeItem("loggedBlogUser");
    const name = user.username;
    setUser(null);
    blogService.setToken(null);
    window.location.reload();
    setNotification(`${name} successfully logged out`, "success");
    navigate("/");
  };

  const addBlog = (blogObject) => {
    blogService
      .create(blogObject)
      .then((returnedBlog) => {
        const id = returnedBlog.user;
        returnedBlog.user = {
          id,
          username: user.username,
          name: user.name,
        };
        setBlogs(blogs.concat(returnedBlog));
        setNotification(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`, "success");
      })
      .catch((err) => setNotification(err.response.data.error, "error"));
    navigate("/");
  };

  const updateLikes = async (id) => {
    const blogToUpdate = await blogService.getOne(id);
    blogToUpdate.likes = blogToUpdate.likes + 1;

    blogService
      .update(id, blogToUpdate)
      .catch((err) => setNotification(err.response.data.error, "error"));

    const blogsNew = blogs.map((blog) => {
      blog.likes = blog.id === id ? blog.likes + 1 : blog.likes;
      return blog;
    });
    setBlogs(blogsNew.sort((a, b) => b.likes - a.likes));
  };

  const handleRemove = async (id) => {
    const blogToDelete = blogs.filter((blog) => blog.id === id);
    console.log(blogToDelete);
    if (window.confirm(`Remove blog: ${blogToDelete[0].title}?`)) {
      await blogService
        .remove(id)
        .then(() => {
          setNotification(`Blog ${blogToDelete.title} is successfully removed`, "success");
          const updatedBlogs = blogs.filter((blog) => blog.id !== id);
          setBlogs(updatedBlogs.sort((a, b) => b.likes - a.likes));
        })
        .catch((err) => setNotification(err.response.data.error, "error"));
    }
    navigate("/");
  };

  const match = useMatch("/blogs/:id");
  const blog = match ? blogs.find((blog) => blog.id === match.params.id) : null;
  const hoverStyle = {
    "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
  };

  useEffect(() => {
    const loggedInUser = window.localStorage.getItem("loggedBlogUser");
    if (loggedInUser) {
      const user = JSON.parse(loggedInUser);
      setUser(user);
      blogService.setToken(user.token);
    }
  }, []);

  useEffect(() => {
    blogService.getAll().then((blogs) => setBlogs(blogs));
  }, []);

  return (
    <Container>
      <AppBar position="static">
        <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
          <h1>Blog App</h1>
          <div>
            <Button color="inherit" component={Link} to="/" sx={hoverStyle}>
              blogs
            </Button>
            {user && (
              <Button
                color="inherit"
                component={Link}
                to="/create"
                sx={hoverStyle}
              >
                new blog
              </Button>
            )}
            {!user ? (
              <Button
                color="inherit"
                component={Link}
                to="/login"
                sx={hoverStyle}
              >
                login
              </Button>
            ) : (
              <Button color="inherit" onClick={handleLogout} sx={hoverStyle}>
                logout
              </Button>
            )}
          </div>
        </Toolbar>
      </AppBar>
      <div>
        {message && <Notification />}
        <Routes>
          <Route
            path="/"
            element={
              <ErrorBoundary>
                <Blogs
                  blogs={blogs}
                  updateLikes={updateLikes}
                  handleRemove={handleRemove}
                  user={user ? user.name : ""}
                />
              </ErrorBoundary>
            }
          />
          <Route
            path="/blogs/:id"
            element={
              <ErrorBoundary>
                <Blog
                  blog={blog}
                  updateLikes={updateLikes}
                  handleRemove={handleRemove}
                  user={user ? user.name : ""}
                />
              </ErrorBoundary>
            }
          />
          <Route
            path="/create"
            element={
              <ErrorBoundary>
                <CreateBlog createBlog={addBlog} />
              </ErrorBoundary>
            }
          />
          <Route
            path="/login"
            element={
              <ErrorBoundary>
                <Login
                  username={username}
                  password={password}
                  setUsername={setUsername}
                  setPassword={setPassword}
                  handleLogin={handleLogin}
                />
              </ErrorBoundary>
            }
          />
          <Route path="*" element={<h2>404 - Page not found</h2>} />
        </Routes>
      </div>
    </Container>
  );
};

export default App;
