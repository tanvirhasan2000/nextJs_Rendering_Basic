import React from 'react'

export const Post = (post) => {
  
  return (
    <div className='border border-gray-300 p-4 mb-4 text-emerald-400'>
        <h3>{post.post.title}</h3>
        <p>{post.post.body}</p>
    </div>
  )
}
