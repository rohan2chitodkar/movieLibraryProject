import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Watchlist from './pages/Watchlist'
import Contact from './pages/Contact'
import MovieDetails from './pages/MovieDetails'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Header />
          <Home />
        </>
      )
    },
    {
      path: "/watchlist",
      element: (
        <>
          <Header />
          <Watchlist />
        </>
      )
    },
    {
      path: "/contact",
      element: (
        <>
          <Header />
          <Contact />
        </>
      )
    },
    {
      path: "/movie/:id",
      element: (
        <>
          <Header />
          <MovieDetails />
        </>
      )
    }
  ])
  
  return <RouterProvider router={router} />
}

export default App
