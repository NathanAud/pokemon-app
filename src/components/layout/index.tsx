import React from 'react'
import Header from '../header'
import { Outlet } from 'react-router'
import Footer from '../footer'

const Layout = () => {
  return (
    <div className='flex flex-col h-full w-full'>
        <Header className='hidden md:flex'/>
        <div className='flex-1'>
            <Outlet/>
        </div>
        <Footer/>
    </div>
  )
}

export default Layout