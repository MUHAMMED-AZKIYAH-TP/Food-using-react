import React from 'react'
import Header from '../components/Header'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from '../components/Footer'

const UserLayout = () => {
  const Location = useLocation();
  const hideLayout = Location.pathname === '/login' || Location.pathname === '/register';
  return (
    <div>
      {!hideLayout && < Header/>}
      <Outlet/>
      {!hideLayout && <Footer/>}
    </div>
  )
}

export default UserLayout
