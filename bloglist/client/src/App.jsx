import { useEffect } from "react";
import { Container, AppBar, Toolbar, Button } from "@mui/material";
import { useNavigate, Routes, Route, Link } from "react-router-dom";

import Blogs from "./components/Blogs";
import Blog from "./components/Blog";
import Login from "./components/Login";
import CreateBlog from "./components/CreateBlog";
import Notification from "./components/Notification";
import ErrorBoundary from "./components/ErrorBoundary";
import Users from "./components/Users"
import User from "./components/User"

import { useNotificationMessage } from "./store/storeNotification";
import { useUserActions, useUserValue, useGetUserList } from "./store/storeUser";
import { useBlogActions } from "./store/storeBlogs";

const App = () => {

  const user = useUserValue();
  const navigate = useNavigate();
  const { initialize } = useBlogActions()
  const initializeUsers = useGetUserList()


  const { message } = useNotificationMessage()
  const { logout, userIsLoggedIn } = useUserActions()

  const handleLogout = () => {
    logout()
    navigate("/");
  };

  const hoverStyle = {
    "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
  };

  useEffect(() => {
    userIsLoggedIn()
  }, [userIsLoggedIn])

  useEffect(() => {
    initialize()
  }, [initialize]);

  useEffect(() => {
    initializeUsers()
  }, [initializeUsers])

  return (
    <Container>
      <AppBar position="static">
        <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
          <h1>Blog App</h1>
          <div>
            <Button color="inherit" component={Link} to="/" sx={hoverStyle}>
              blogs
            </Button>
            <Button color="inherit" component={Link} to="/users" sx={hoverStyle}>
              users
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
      <ErrorBoundary>
        <div>
          {message && <Notification />}
          <Routes>
            <Route
              path="/"
              element={<Blogs />}
            />
            <Route
              path="/users"
              element={<Users />}
            />
            <Route
              path="/blogs/:id"
              element={<Blog />}
            />
            <Route
              path="/users"
              element={<Users />}
            />
            <Route
              path="/users/:id"
              element={<User />}
            />
            <Route
              path="/create"
              element={<CreateBlog />}
            />
            <Route
              path="/login"
              element={<Login />}
            />
            <Route path="*" element={<h2>404 - Page not found</h2>} />
          </Routes>
        </div>
      </ErrorBoundary>

    </Container>
  );
};

export default App;
