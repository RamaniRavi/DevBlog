import React, { Component } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import Blog from './Pages/Blog'
import Login from './Pages/Login'
import Signup from './Pages/signup'
import About from './Pages/About'
import Navbar from './components/Navbar'
import Footer from './components/footer'

const router = createBrowserRouter([
  {
    path: "/",
    element: <><Navbar/><Home /><Footer/></>
  },
  {
    path: "/blogs",
    element: <><Navbar/><Blog /><Footer/></>
  },
  {
    path: "/about",
    element: <><Navbar/><About /><Footer/></>
  },
  {
    path: "/signup",
    element: <><Navbar/><Signup /></> 
  },
  {
    path: "/login",
    element: <><Navbar/><Login /></>
  }
])

export class App extends Component {
  render() {
    return (
      <>
        <RouterProvider router={router}/>
      </>
    )
  }
}

export default App
