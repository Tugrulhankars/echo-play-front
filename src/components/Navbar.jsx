import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectIsAuthenticated, selectUser, logout } from '../redux/slice/authSlice'
import { getCurrentUser, selectCurrentUser, clearUser } from '../redux/slice/userSlice'

function Navbar() {
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const authUser = useSelector(selectUser)
  const currentUser = useSelector(selectCurrentUser)

  // Login sonrası kullanıcı bilgilerini getir
  useEffect(() => {
    if (isAuthenticated && !currentUser) {
      dispatch(getCurrentUser())
    }
  }, [isAuthenticated, currentUser, dispatch])

  // Kullanıcı bilgilerini öncelikle currentUser'dan al, yoksa authUser'dan al
  const user = currentUser || authUser

  const handleLogout = () => {
    dispatch(logout())
    dispatch(clearUser())
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="text-xl font-bold text-gray-800">EchoPlay</span>
              </Link>
            </div>
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                <Link to="/" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900">
                  Ana Sayfa
                </Link>
                <Link to="/about" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900">
                  Hakkımızda
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {user?.firstName ? user.firstName.charAt(0).toUpperCase() : 
                       user?.username ? user.username.charAt(0).toUpperCase() : 'U'}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {user?.firstName ? `${user.firstName} ${user.lastName}` : 
                     user?.username ? user.username.split('@')[0] : 'Kullanıcı'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition"
                >
                  Çıkış Yap
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition">
                  Giriş Yap
                </Link>
                <Link to="/register" className="rounded-md px-3 py-2 text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 transition">
                  Kayıt Ol
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar