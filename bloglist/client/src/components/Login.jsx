import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import { useUserActions } from "../store/storeUser";
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useUserActions()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault();
    login(username, password)
    navigate("/");
  };

  return (
    <>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <TextField
            label="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            id="username"
            type="text"
          />
        </div>
        <div>
          <TextField
            label="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            type="password"
            style={{ marginTop: 10 }}
          />
        </div>
        <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
          login
        </Button>
      </form>
    </>
  );
};

export default Login;
