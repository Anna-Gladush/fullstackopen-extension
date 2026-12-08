import { Link } from "react-router-dom";
import { useBlogList } from "../store/storeBlogs";
const Blogs = () => {
  const blogs = useBlogList()
  return (
    <div>
      <h2>blogs</h2>
      <ul>
        {blogs.length !== 0
          ? blogs.map((blog) => (
            <li key={blog.id}>
              <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
            </li>
          ))
          : <p>No blogs available</p>}
      </ul>
    </div>
  );
};

export default Blogs;
