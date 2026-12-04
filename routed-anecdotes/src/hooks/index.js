import { useState, useEffect } from 'react'
import anecdoteService from '../services/anecdotes'

export const useField = (type, name) => {
  const [value, setValue] = useState('')

  const onChange = (e) => {
    setValue(e.target.value)
  }

  const reset = () => {
    setValue('')
  }

  return {
    reset,
    fieldprops: {
      type,
      name,
      value,
      onChange,
    }
  }
}

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])

  useEffect(() => {
    anecdoteService.getAll().then(data => setAnecdotes(data))
  }, [])

  const addAnecdote = async (obj) => {
    const newAnecdote = {
      content: obj.content.fieldprops.value, 
      author: obj.author.fieldprops.value, 
      info: obj.info.fieldprops.value
    }
    const returnedAnecdote = await anecdoteService.createNew(newAnecdote)
    setAnecdotes(prev => [...prev, returnedAnecdote])
  }

  const deleteAnecdote = (id) => {
    anecdoteService.deleteAnecdote(id)
    setAnecdotes(prev => prev.filter(a => a.id !== id))
  }
  return {
    anecdotes,
    addAnecdote,
    deleteAnecdote
  }
}