"use client"
import React, { useState } from "react";
import { assets } from "@/assets/assets";
import Link from "next/link"
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";
// Clerk ke naye components
import { useUser, UserButton, SignInButton } from "@clerk/nextjs";

const Navbar = () => {
  const { isSeller, router } = useAppContext();
  const [searchQuery, setSearchQuery] = useState("");
  
  // User ka status check karne ke liye
  const { isSignedIn, user } = useUser();

  const handleSearch = (e) => {
    e.preventDefault();
    if(searchQuery.trim()){
        router.push(`/all-products?search=${searchQuery}`);
    }
  }

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 border-b border-gray-300 text-gray-700">
      <Image
        className="cursor-pointer w-28 md:w-32"
        onClick={() => router.push('/')}
        src={assets.logo}
        alt="logo"
      />
      
      {/* Desktop Links */}
      <div className="flex items-center gap-4 lg:gap-8 max-md:hidden">
        <Link href="/" className="hover:text-gray-900 transition">Home</Link>
        <Link href="/all-products" className="hover:text-gray-900 transition">Shop</Link>
        <Link href="/" className="hover:text-gray-900 transition">About Us</Link>
        <Link href="/" className="hover:text-gray-900 transition">Contact</Link>
        {isSeller && <button onClick={() => router.push('/seller')} className="text-xs border px-4 py-1.5 rounded-full">Seller Dashboard</button>}
      </div>

      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-500/10 px-3 py-1.5 rounded-full">
            <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none text-sm w-32 md:w-48 text-gray-700" 
            />
            <button type="submit">
                <Image className="w-4 h-4 cursor-pointer" src={assets.search_icon} alt="search icon" />
            </button>
        </form>

        {/* --- SMART LOGIN/ACCOUNT SECTION --- */}
        {isSignedIn ? (
          <div className="flex items-center gap-4">
            <button onClick={() => router.push('/account')} className="flex items-center gap-2 hover:text-gray-900 transition">
              <Image src={assets.user_icon} alt="user icon" />
              <span className="hidden md:block">Account</span>
            </button>
            <UserButton afterSignOutUrl="/" />
          </div>
        ) : (
          <SignInButton mode="modal">
            <button className="bg-orange-600 text-white px-6 py-2 rounded-full text-sm hover:bg-orange-700 transition">
              Login
            </button>
          </SignInButton>
        )}
      </div>
    </nav>
  );
};

export default Navbar;