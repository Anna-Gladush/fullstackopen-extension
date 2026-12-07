import { useState } from "react"
import { TextField, Button } from "@mui/material";
import { useBlogActions } from "../store/storeBlogs";
import { useParams } from "react-router-dom"

const CommentForm = () => {
  const [comment, setComment] = useState('')
  const { comment: createComment } = useBlogActions()
  const id = useParams().id

  const handleComment = async (e) => {
    e.preventDefault()
    if (comment === "") return
    try {
      await createComment(id, comment)
      setComment('')
    } catch (err) {
      console.error(err.message)
    }
  }
  return (
    <form onSubmit={handleComment} style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
      <TextField
        placeholder="add a comment"
        type="text"
        id="comment"
        name="comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        sx={{ width: 250 }}
      />
      <Button sx={{ height: '55px' }} type="submit" variant="contained">add comment</Button>
    </form>
  )
}

export default CommentForm