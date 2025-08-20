import React from 'react';
import { Link } from 'react-router-dom';
import logo from '/images/logo.png'


const Header = () => {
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
                <img src="/images/home.png" alt="home" className="w-[18px] mr-2" />
                Home
              </Link>
            </li>
            <li className="mr-7">
              <Link className="flex items-center text-[18px]" to="/search">
                <img src="/images/search.png" alt="search" className="w-[18px] mr-2" />
                Search
              </Link>
            </li>
            <li className="mr-7">
              <Link className="flex items-center text-[18px]" to="/cart">
                <img src="/images/bag.png" alt="cart" className="w-[18px] mr-2" />
                Cart
              </Link>
            </li>
            <li className="mr-7">
              <Link className="flex items-center text-[18px]" to="/account">
                <img src="/images/user.png" alt="account" className="w-[18px] mr-2" />
                Account
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex justify-end items-center gap-2">
          <img className="w-[18px]" src="/images/map.png" alt="location" />
          <p className="pb-2 border-b-2 border-yellow-400 font-semibold text-[16px] mr-4">
            Tirur, Malappuram
          </p>
          <Link to="/logout" className="p-2 bg-gray-600 rounded-full">
            <img src="/images/logout.png" alt="logout" className="w-[16px]" />
          </Link>
        </div>
      </section>
    </header>
  );
};

export default Header;
