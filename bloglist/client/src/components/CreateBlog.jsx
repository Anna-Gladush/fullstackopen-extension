import { useState } from "react";
import { TextField, Button } from "@mui/material";
import { useBlogActions } from "../store/storeBlogs";
import { useNavigate } from "react-router-dom"

const CreateBlog = () => {
  const { createBlog } = useBlogActions()
  const [newBlog, setNewBlog] = useState({
    title: "",
    author: "",
    url: "",
  });
  const navigate = useNavigate()

  const addBlog = (e) => {
    e.preventDefault();
    if (newBlog === "") return;
    createBlog(newBlog);
    setNewBlog({
      title: "",
      author: "",
      url: "",
    });
    navigate("/");
  };

  const handleInputChange = (e, key) => {
    setNewBlog({
      ...newBlog,
      [key]: e.target.value,
    });
  };
  return (
    <div>
      <h2>create new blog</h2>
      <form onSubmit={addBlog}>
        <div>
          <TextField
            label="title"
            value={newBlog.title}
            onChange={(e) => handleInputChange(e, "title")}
            id="title"
            type="text"
            style={{ marginTop: 10 }}
          />
        </div>
        <div>
          <TextField
            label="author"
            value={newBlog.author}
            onChange={(e) => handleInputChange(e, "author")}
            id="author"
            type="text"
            style={{ marginTop: 10 }}
          />
        </div>
        <div>
          <TextField
            label="url"
            value={newBlog.url}
            onChange={(e) => handleInputChange(e, "url")}
            id="url"
            type="url"
            style={{ marginTop: 10 }}
          />
        </div>
        <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
          create
        </Button>
      </form>
    </div>
  );
};

export default CreateBlog;
