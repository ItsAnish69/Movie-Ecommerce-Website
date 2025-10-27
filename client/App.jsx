import React from 'react'
import Navbar from './components/navbar'
import Footer from './components/footer'
import Home from './pages/home'
import Movies from './pages/movies'
import MovieDetails from './pages/movieDetails'
import SeatLayout from './pages/seatLayout'
import Booking from './pages/booking'
import Favourite from './pages/favourite'
import {Route, Routes, useLocation} from 'react-router-dom'
import {Toaster} from 'react-hot-toast'

const App = () => {

  const isAdminRoute = useLocation().pathname.startsWith('/admin')

  return (
    <>
    <Toaster/>
      {!isAdminRoute && <Navbar/>}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/movies' element={<Movies/>}/>
        <Route path='/movies/:id' element={<MovieDetails/>}/>
        <Route path='/movies/:id/:date' element={<SeatLayout/>}/>
        <Route path='/my-bookings' element={<Booking/>}/>
        <Route path='/favourite' element={<Favourite/>}/>
      </Routes>
      {!isAdminRoute && <Footer/>}

    </>
  )
}

export default App