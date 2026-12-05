import { useState, useEffect } from "react";
import { Container, AppBar, Toolbar, Button } from "@mui/material";
import { useNavigate, Routes, Route, Link } from "react-router-dom";

import Blogs from "./components/Blogs";
import Blog from "./components/Blog";
import blogService from "./services/blogs";
import Login from "./components/Login";
import loginService from "./services/login";
import CreateBlog from "./components/CreateBlog";
import Notification from "./components/Notification";
import ErrorBoundary from "./components/ErrorBoundary";

import { useNotificationMessage, useNotificationActions } from "./store/storeNotification";

const App = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const { message } = useNotificationMessage()
  const { setNotification } = useNotificationActions()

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
                <Blogs />
              </ErrorBoundary>
            }
          />
          <Route
            path="/blogs/:id"
            element={
              <ErrorBoundary>
                <Blog user={user ? user.name : ""} />
              </ErrorBoundary>
            }
          />
          <Route
            path="/create"
            element={
              <ErrorBoundary>
                <CreateBlog />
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
