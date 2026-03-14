
import './App.css'
import RegisterForm from './components/RegisterForm'
import LoginForm from './components/LoginForm'
import {Route,Routes} from 'react-router-dom'
import { useState } from 'react'
import BusList from './components/BusList'
import BusSeats from './components/BusSeats'
import UserBookings from './components/userBookings'
import Wrapper from './components/Wrapper'
function App() {
   const [token,setToken] = useState(localStorage.getItem('token'))
   const [userId, setUserId] = useState(localStorage.getItem('userId'))

   const handleLogin = (token,userId) =>{
    localStorage.setItem('token',token)
    localStorage.setItem('userId',userId)
   }

  const handleLogout=()=>{
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
  }

  return(
        <>
          <Wrapper handleLogout = {handleLogout} token = {token}>
            <Routes>
              <Route path = "/" element={<BusList/>}></Route>
              <Route path ="/register" element={<RegisterForm/>}/>
              <Route path ="/login" element={<LoginForm onLogin = {handleLogin}/>}/>
              <Route path = "/bus/:busId" element={<BusSeats token={ token }/>}></Route>
              <Route path = "/my-bookings" element = {<UserBookings token={token} userId={userId}/>}/>
            </Routes>
          </Wrapper>
        </>
      )

}

export default App
