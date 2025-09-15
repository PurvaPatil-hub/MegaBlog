import React from 'react'
import { Container, PostForm } from '../components'

function AddPost() {
  return (
    <div className="py-12 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 min-h-screen">
      <Container>
        <div className="max-w-4xl mx-auto bg-gradient-to-b from-purple-50 via-pink-50 to-indigo-50 backdrop-blur-sm shadow-xl rounded-2xl p-8 border border-gray-200">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
            ✍️ Create a New Post
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Share your thoughts, stories, and spiritual insights with the world 🌸
          </p>
          <PostForm />
        </div>
      </Container>
    </div>
  )
}

export default AddPost
