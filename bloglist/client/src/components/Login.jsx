import { TextField, Button } from '@mui/material'
const Login = ({ username, password, setUsername, setPassword, handleLogin }) => {

  return (
    <>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <TextField
            label='username'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            id='username'
            type='text'
          />
        </div>
        <div>
          <TextField
            label='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id='password'
            type='password'
            style={{ marginTop: 10 }}
          />
        </div>
        <Button
          type="submit"
          variant="contained"
          style={{ marginTop: 10 }}
        >
          login
        </Button>
      </form>
    </>

  )
}

export default Login