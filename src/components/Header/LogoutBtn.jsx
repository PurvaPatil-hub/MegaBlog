import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'

function LogoutBtn() {
  const dispatch = useDispatch()

  const logoutHandler = () => {
    authService.logout().then(() => {
      dispatch(logout())
    })
  }

  return (
    <button
      onClick={logoutHandler}
      className="inline-block px-6 py-2 text-white font-medium rounded-full 
                 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500
                 hover:scale-105 hover:shadow-lg hover:opacity-90
                 transition-all duration-300"
    >
      Logout
    </button>
  )
}

export default LogoutBtn
