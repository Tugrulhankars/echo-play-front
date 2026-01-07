/* eslint-disable no-undef */

import './App.css'
import MainLayout from './layouts/MainLayout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import RegisterPage from './pages/RegisterPage'
import NotFound from './errors/NotFound'
import AboutPage from './pages/AboutPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '', element: <HomePage /> },
    ]
  },
  {
    path: '/about',
    element: <AboutPage />
  },
  {
    path: '/login',
    element: <LoginPage />
  }, 
  {
    path: '/register',
    element: <RegisterPage />
  },
  {
    path: '*',
    element: <NotFound />
  }
])

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
