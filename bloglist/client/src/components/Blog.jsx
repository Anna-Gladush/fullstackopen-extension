import {
  Button,
  Card,
  CardContent,
  CardActions,
  Typography,
  Link,
} from "@mui/material";

const Blog = ({ blog, handleRemove, updateLikes, user }) => {
  if (!blog) {
    return null;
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
          onClick={() => updateLikes(blog.id)}
          disabled={user === "" ? true : false}
          variant="outlined"
        >
          like
        </Button>
        {user === blog.user.name && (
          <Button
            onClick={() => handleRemove(blog.id)}
            variant="outlined"
            color="error"
          >
            remove
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default Blog;
