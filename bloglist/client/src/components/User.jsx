import { useUserList } from "../store/storeUser"
import { useParams, Link } from "react-router-dom"

const User = () => {
  const users = useUserList()
  const id = useParams().id
  const user = users.find(u => u.id === id)

  return (
    <>
      <h2>{user.name}</h2>
      {user.blogs.length === 0 ? <p>no blogs yet</p> : (
        <div>
          <h3>added blogs</h3>
          <ul>
            {user.blogs.map(blog => (
              <li key={blog.id}>
                <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
              </li>
            ))}
          </ul>
        </div>)}
    </>
  )
}

export default User