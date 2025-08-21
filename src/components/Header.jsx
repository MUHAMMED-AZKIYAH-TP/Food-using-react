import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '/images/logo.png'
import home from '/images/home.png'
import search from '/images/search.png'
import bag from '/images/bag.png'
import user from '/images/user.png'
import map from '/images/map.png'
import logout from '/images/logout.png'
import { useSign } from '../context/AuthContext';
import { LogIn } from 'lucide-react';


const Header = () => {
  const {isAuthenticated} = useSign()
  const [open, setOpen] = useState(false)
  return (
    <header className="h-[80px] shadow-md">
      <section className="wrapper h-full flex justify-between items-center">
        <div>
          <h1>
            <Link to="/">
              <img className="w-[90px]" src={logo} alt="logo" />
            </Link>
          </h1>
        </div>

        <div className="hidden md:block">
          <ul className="flex justify-center items-center">
            <li className="mr-7">
              <Link className="flex items-center text-[18px]" to="/">
                <img src={home} alt="home" className="w-[18px] mr-2" />
                Home
              </Link>
            </li>
            <li className="mr-7">
              <Link className="flex items-center text-[18px]" to="/search">
                <img src={search} alt="search" className="w-[18px] mr-2" />
                Search
              </Link>
            </li>
            <li className="mr-7">
              <Link className="flex items-center text-[18px]" to="/cart">
                <img src={bag} alt="cart" className="w-[18px] mr-2" />
                Cart
              </Link>
            </li>
            <li className="mr-7">
              <Link className="flex items-center text-[18px]" to="/account">
                <img src={user} alt="account" className="w-[18px] mr-2" />
                Account
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex justify-end items-center gap-2">
          <img className="w-[18px]" src={map} alt="location" />
          <p className="pb-2 border-b-2 border-yellow-400 font-semibold text-[16px] mr-4">
            Tirur, Malappuram
          </p>
          {isAuthenticated?
            <Link to="/logout" className="p-2 bg-gray-600 rounded-full">
              <img src={logout} alt="logout" className="w-[16px]" />
            </Link>
          :
            <div className='relative'>
              <LogIn onClick={()=> setOpen(!open)} className="w-[16px]"/>
              {open &&(
                <div className='bg-white p-5 rounded-lg shadow-lg absolute right-0 z-30 top-12'>
                  <Link to={'login/'}><button className='hover:text-[#f37712] mb-2 py-2 border-b-2 w-full border-black'>Login</button></Link>
                  <Link to={'register/'}><button className='hover:text-[#f37712]'>Register</button></Link>
                </div>
              )}
            </div>
          }
        </div>
      </section>
    </header>
  );
};

export default Header;
