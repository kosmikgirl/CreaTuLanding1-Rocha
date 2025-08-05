import React from 'react'
import { CartWidget } from './CartWidget'

const navBarList = [
    {
        name: 'Home',
        url: '/home'
    },
    {
        name: 'About',
        url: '/about'
    },
    {
        name: 'Categories',
        url: '/categories'
    },
    {
        name: 'Sale',
        url: '/sale'
    }
]

export const Navbar = () => {
  return (
    <nav className='bg-purple-400 m-3 rounded-lg'>
        <div className='p-5 flex justify-between'>
            <a href='/home' className=''>My E-commerce</a>
            <ul className='flex'>
                { navBarList.map((item) => <li className='text-white cursor-pointer px-5'>{item.name}</li>)}
            </ul>
            <CartWidget />
        </div>
    </nav>
  )
}
