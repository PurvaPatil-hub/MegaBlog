import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
    // console.log(featuredImage);
    
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-gradient-to-br from-purple-100 to-pink-100  rounded-xl p-2'>
            <div className='w-full justify-center mb-4'>
                <img src={appwriteService.getFilePreview(featuredImage)} alt={title}
                className='w-full h-65 object-cover rounded-t-xl' />

            </div>
            <h2
            className='text-xl font-bold text-center text-gray-900'
            >{title}</h2>
        </div>
    </Link>
  )
}


export default PostCard