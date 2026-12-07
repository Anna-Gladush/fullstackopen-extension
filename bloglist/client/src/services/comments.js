const baseUrl = "/api/blogs"

const getComments = async (id) => {
  const response = await fetch(`${baseUrl}/${id}/comments`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch comments')
  }

  return await response.json()
}

const leaveAComment = async (id, comment) => {
  const response = await fetch(`${baseUrl}/${id}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({comment})
  })

  if (!response.ok) {
    throw new Error('Failed to create comment')
  }

  return await response.json()
}

export default { getComments, leaveAComment }