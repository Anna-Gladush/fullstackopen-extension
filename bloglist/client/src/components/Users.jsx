import { useEffect } from "react"
import { useUserList, useGetUserList } from "../store/storeUser"
import { TableContainer, Table, TableHead, TableBody, TableRow, TableCell, Paper } from "@mui/material";
import { Link } from "react-router-dom";

const Users = () => {
  const users = useUserList()
  const initialize = useGetUserList()

  useEffect(() => {
    initialize()
  }, [initialize])
  return (
    <>
      <h2>Users</h2>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Username</TableCell>
              <TableCell align="left">Blogs created</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id}>
                <TableCell align="left"><Link to={`/users/${user.id}`}>{user.name}</Link></TableCell>
                <TableCell align="left">{user.username}</TableCell>
                <TableCell align="left">{user.blogs.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  )
}

export default Users