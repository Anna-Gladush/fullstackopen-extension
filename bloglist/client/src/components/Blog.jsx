import {
  Button,
  Card,
  CardContent,
  CardActions,
  Typography,
  Link,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useBlogActions, useBlogList } from "../store/storeBlogs";
import { useUserValue } from "../store/storeUser";
import CommentForm from "./CommentForm"

const Blog = () => {
  const { likeBlog, removeBlog } = useBlogActions()
  const blogs = useBlogList()
  const user = useUserValue();

  const navigate = useNavigate()
  const id = useParams().id
  const blog = blogs.find(b => b.id === id)

  const handleRemove = async (id) => {
    removeBlog(id)
    navigate("/");
  };

  if (!blog) {
    return <Typography>Loading blog...</Typography>
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h2" style={{ fontSize: 32, marginBottom: 10 }}>
          {blog.title}
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: "text.secondary", marginBottom: "10px" }}
        >
          by {blog.author}
        </Typography>
        <Link color="primary" href={blog.url}>
          {blog.url}
        </Link>
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", marginTop: "10px" }}
        >
          Added by {blog.user.name}
        </Typography>
      </CardContent>
      <CardActions>
        <Typography variant="body1">
          {blog.likes} {blog.likes === 1 ? "like" : "likes"}
        </Typography>
        <Button
          onClick={() => likeBlog(blog.id)}
          disabled={!user}
          variant="outlined"
        >
          like
        </Button>
        {user.name === blog.user.name && (
          <Button
            onClick={() => handleRemove(blog.id)}
            variant="outlined"
            color="error"
          >
            remove
          </Button>
        )}
      </CardActions>
      <CardContent>
        <Typography variant="h3" style={{ fontSize: 32, marginBottom: 10 }}>comments</Typography>
        <CommentForm />
        <ul>
          {blog.comments.length === 0 ? <p>No comments yet. Leave one</p> : blog.comments.map(com => (
            <li key={com}>{com}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default Blog;
