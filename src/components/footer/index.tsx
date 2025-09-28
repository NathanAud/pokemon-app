import React from 'react'
import { Link } from 'react-router'

const Footer = () => {
  return (
    <footer className='w-full px-8 py-4 flex gap-4 justify-evenly sticky bottom-0 bg-white md:hidden'>
        <div className="flex justify-center flex-1">
          <Link to={'/'} className='flex flex-col items-center px-4'>
              <img src="/images/home.png" alt="" className='w-8' />
              <p>Home</p>
          </Link>
        </div>
        <div className='flex justify-center flex-1'>
            <Link to={'/mypokemon'} className='flex flex-col items-center'>
                <img src="/images/Pokeball.svg" alt="" className='w-8' />
                <p>My Pokemon</p>
            </Link>
        </div>
    </footer>
  )
}

export default Footer