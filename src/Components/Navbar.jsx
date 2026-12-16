import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  const [visible, setVisible] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="flex items-center justify-between py-5 font-medium">
      <img src="/bibian-logo.png" alt="Bibian E-Commerce" className="h-12 w-auto" />

      <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 ${
                isActive ? 'text-purple-600' : 'text-gray-700'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <p>{link.name}</p>
                <hr
                  className={`w-2/4 border-none h-[1.5px] ${
                    isActive ? 'bg-purple-600' : 'hidden'
                  }`}
                />
              </>
            )}
          </NavLink>
        ))}
      </ul>

      <div className="flex items-center justify-end gap-6">
        <img src="/search.png" className="w-5 cursor-pointer" alt="Search" />

        <div className="group relative">
          <img src="/user.png" className="w-5 cursor-pointer" alt="User" />
          <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500">
              <p className="cursor-pointer hover:text-black">My Profile</p>
              <p className="cursor-pointer hover:text-black">Orders</p>
              <p className="cursor-pointer hover:text-black">Logout</p>
            </div>
          </div>
        </div>

        <Link to="/cart" className="relative">
          <img src="/lock-shield.png" className="w-5 min-w-5" alt="Cart" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            10
          </p>
        </Link>

        <img
          onClick={() => setVisible(true)}
          src="/menu.png"
          className="w-5 cursor-pointer sm:hidden"
          alt="Menu"
        />
      </div>

      <div
        className={`fixed top-0 right-0 bottom-0 z-50 overflow-hidden bg-white transition-all sm:hidden ${
          visible ? 'w-full' : 'w-0'
        }`}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-3 p-4 cursor-pointer border-b"
          >
            <p className="text-lg">&larr; Back</p>
          </div>

          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setVisible(false)}
              className={({ isActive }) =>
                `py-3 pl-6 border-b ${isActive ? 'text-purple-600 font-semibold' : ''}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Navbar;