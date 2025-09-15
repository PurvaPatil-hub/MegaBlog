import React from 'react'
import { Container, Logo, LogoutBtn } from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()

  const navItems = [
    { name: 'Home', slug: "/", active: true },
    { name: "Login", slug: "/login", active: !authStatus },
    { name: "Signup", slug: "/signup", active: !authStatus },
    { name: "All Posts", slug: "/all-posts", active: authStatus },
    { name: "Add Post", slug: "/add-post", active: authStatus },
  ]

  return (
    <header className="sticky top-0 z-50 my-4 mx-4 bg-white shadow-md bg-gradient-to-r from-purple-200 via-pink-100 to-indigo-200 ">
      <Container>
        <nav className="flex items-center justify-between py-3">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Logo width="60px" />
            <span className="text-xl font-bold text-purple-700 hidden sm:inline">
              Spiritual Blog
            </span>
          </Link>

          {/* Navigation */}
          <ul className="flex items-center gap-4">
            {navItems.map(
              (item) =>
                item.active && (
                  <li key={item.name}>
                    <button
                      onClick={() => navigate(item.slug)}
                      className="px-5 py-2 text-gray-700 font-medium rounded-full 
                                 hover:bg-purple-100 hover:text-purple-700 
                                 transition-all duration-300 "
                    >
                      {item.name}
                    </button>
                  </li>
                )
            )}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
