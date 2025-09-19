"use client"
import { cartcontext } from '@/context/CartContext';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import React, { useContext, useState } from 'react';

export default function Navbar() {
  const { numbercartitem } = useContext(cartcontext);
  const [isOpen, setIsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false); // للتحكم في Dropdown
  const { data: session, status } = useSession();

  function logout() {
    signOut({ callbackUrl: "/login" })
  }

  return (
    <nav className="bg-emerald-600 text-white sticky top-0 z-50 shadow-md">
      <div className="container mx-auto w-full lg:w-[80%] flex justify-between items-center p-4">
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold">
          <i className="fa-solid fa-cart-shopping"></i>
          <Link href="/">FreshCart</Link>
        </div>

        {/* Hamburger Menu Button for Mobile */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        {/* Links (Desktop) */}
        <div className="hidden lg:flex lg:gap-8 items-center">
          <ul className="flex gap-6 items-center">
            <li><Link href="/">Home</Link></li>
            {session && (
              <li>
                <Link className='relative' href="/cart">
                  Cart
                  {numbercartitem > 0 &&
                    <span className='absolute top-[-10px] end-[-10px] flex size-5 rounded-full justify-center items-center bg-white text-emerald-600 '>
                      {numbercartitem}
                    </span>
                  }
                </Link>
              </li>
            )}
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/categories">Categories</Link></li>
            <li><Link href="/brands">Brands</Link></li>

            {/* Settings Dropdown */}
            {session && (
              <li className="relative">
                <button
                  onClick={() => setSettingsOpen(!settingsOpen)}
                  className="hover:text-yellow-300 flex items-center gap-1"
                >
                  Settings
                  <i className={`fa-solid fa-angle-down transition-transform ${settingsOpen ? "rotate-180" : ""}`}></i>
                </button>
                {settingsOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded shadow-md">
                    <Link
                      href="/change-password"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setSettingsOpen(false)}
                    >
                      Change Password
                    </Link>
                    <Link
                      href="/update-profile"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={() => setSettingsOpen(false)}
                    >
                      Update Profile
                    </Link>
                  </div>
                )}
              </li>
            )}
          </ul>
        </div>

        {/* Social & Auth (Desktop) */}
        <div className="hidden lg:flex items-center gap-4">
          <ul className="flex gap-4 ">
            {!session ? (<>
              <li><Link href=""><i className='fab fa-facebook'></i></Link></li>
              <li><Link href=""><i className='fab fa-instagram'></i></Link></li>
              <li><Link href=""><i className='fab fa-twitter'></i></Link></li>
              <li><Link href="/wishlist"><i className="fa-solid fa-heart"></i></Link></li>
              <li><Link href=""><i className='fab fa-tiktok'></i></Link></li>
              <li><Link href=""><i className='fab fa-linkedin'></i></Link></li>
              <li><Link href="/register" className="hover:text-yellow-300">Register</Link></li>
              <li><Link href="/login" className="hover:text-yellow-300">Login</Link></li>
            </>) : (
              <>
                <li><Link href="/wishlist"><i className="fa-solid fa-heart"></i></Link></li>
                <li onClick={logout} className="hover:text-yellow-300 cursor-pointer">Signout</li>
                {session && <li>Hi {session?.user?.name}</li>}
              </>
            )}
          </ul>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-emerald-700 px-4 py-6 space-y-4">
          <ul className="flex flex-col gap-4 text-lg">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/cart">Cart</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/categories">Categories</Link></li>
            <li><Link href="/brands">Brands</Link></li>
            {session && <li><Link href="/change-password">Change Password</Link></li>}
          </ul>
          <div className="flex gap-4 mt-4 text-xl">
            <Link href=""><i className="fab fa-facebook"></i></Link>
            <Link href=""><i className="fab fa-instagram"></i></Link>
            <Link href=""><i className="fab fa-twitter"></i></Link>
            <Link href=""><i className="fab fa-tiktok"></i></Link>
            <Link href=""><i className="fab fa-linkedin"></i></Link>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <ul className="flex gap-4">
  {!session ? (
    <>
      <li>
        <Link href="/register" className="hover:text-yellow-300">Register</Link>
      </li>
      <li>
        <Link href="/login" className="hover:text-yellow-300">Login</Link>
      </li>
    </>
  ) : (
    <>
      <li onClick={logout} className="hover:text-yellow-300 cursor-pointer">Signout</li>
      <li>Hi {session?.user?.name}</li>
    </>
  )}
</ul>
          </div>
        </div>
      )}
    </nav>
  );
}
