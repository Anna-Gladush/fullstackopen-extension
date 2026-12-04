import { useNavigate } from "react-router"
import { useField } from "../hooks"
import { useAnecdotes } from '../hooks'

const CreateNew = () => {
  const { addAnecdote } = useAnecdotes()

  const content = useField('text', 'content')
  const author = useField('text', 'author')
  const info = useField('text', 'info')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    addAnecdote({ content, author, info, votes: 0 })
    navigate("/")
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input
            {...content.fieldprops}
          />
        </div>
        <div>
          author
          <input
            {...author.fieldprops}
          />
        </div>
        <div>
          url for more info
          <input
            {...info.fieldprops}
          />
        </div>
        <button>create</button>
        <button onClick={(e) => {
          e.preventDefault()
          content.reset()
          author.reset()
          info.reset()
        }}>reset</button>
      </form>
    </div>
  )
}

export default CreateNew
