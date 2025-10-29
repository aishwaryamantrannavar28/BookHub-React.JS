import React from 'react'
import Welcome from './Compenets/Welcome'
import './Book.css'
import Login from './Compenets/Login'
import Signup from './Compenets/SignUp'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Book from './Compenets/Book'


let axios=createBrowserRouter([
  {
    path:"/",
    element:<Welcome></Welcome>
  },
  {
    path:"/Login",
    element:<Login></Login>  
  },
  {
    path:"/SignUp",
    element:<Signup></Signup>
    },
  {
   path:"/Book",
   element:<Book></Book>
  }
  
 
])
export const App = () => {
  return (

        <div className='main'><RouterProvider router={axios}></RouterProvider></div>
  )
}
