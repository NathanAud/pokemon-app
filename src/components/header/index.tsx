import React from 'react'
import { Link } from 'react-router'

const Header = () => {
  return (
    <header className='w-full px-8 py-4 flex gap-4'>
        <Link to={'/'}><img src="/images/Poké_Ball_icon.svg" alt="" className='w-20'/></Link>
        <nav className='flex gap-2 items-center'>
            <Link to={'/'} className='p-4'>Home</Link>
            <Link to={'/mypokemon'} className='p-4'>My Pokemon</Link>
        </nav>
    </header>
  )
}

export default Header