'use client'

import Link from 'next/link';
import React, { useEffect } from 'react'

const Navbar = () => {
  let token;
  useEffect(() => {
    token = localStorage.getItem('token')
  }, [])


  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };


  return (
    <div className='flex justify-between' style={{ padding: "10px",backgroundColor:'blue',color:'white' }}>
      <div>
        LOGO
      </div>
      <div className='flex gap-2'>
        <Link href="/">Home</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/createproduct">Create Product</Link>
        <button onClick={() => logout()}>
          Logout
        </button>

      </div>
    </div>
  )
}

export default Navbar