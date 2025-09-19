import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Bookticket from './Bookticket'
import Passengerdetails from './Passengerdetails'
import EditRec from './EditRec'
import ViewRec from './ViewRec'

const Navbar = () => {
  return (
    <div>
      <BrowserRouter>
      <ul>
        <li>
            <Link to="/book">
            <h4>Book Ticket</h4>
            </Link>
        </li>
        <li>
            <Link to="/all">
            <h4>Passenger Details</h4>
            </Link>
        </li>
      </ul>
      
      <Routes>
        <Route path='/book' element={<Bookticket/>}/>
         <Route path='/all' element={<Passengerdetails/>}/>
                  <Route path='/edit/:id' element={<EditRec/>}/>
                  <Route path='/view/:id' element={<ViewRec/>}/>

      </Routes>

      </BrowserRouter>
    </div>
  )
}

export default Navbar
