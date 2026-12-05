import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useBlogList, useBlogActions } from "../store/storeBlogs";
const Blogs = () => {
  const blogs = useBlogList()
  const { initialize } = useBlogActions()
  console.log(blogs)
  useEffect(() => {
    initialize()
    console.log('initialized')
  }, [initialize]);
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
