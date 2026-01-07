import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
import Footer from '../components/Footer'
import HomePage from '../pages/HomePage'

function MainLayout() {
  return (
    <main>
        <Navbar/>
         <HomePage/>
        <Footer/>

    </main>
  )
}

export default MainLayout