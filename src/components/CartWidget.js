import React from 'react'
import myImage from '../images/shopping-cart.png'; // adjust the path


export const CartWidget = () => {
  return (
    <div>
        <img src={myImage} alt='shopping-cart' className='w-8'/>
    </div>
  )
}
