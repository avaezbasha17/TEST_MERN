import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Login from './Component/Login'
import Register from './Component/Register'
import Home from './Component/Home'

const App = () => {
  return (
    <div>
        <BrowserRouter>
            <Routes>
                <Route element={<Login/>} path='/'></Route>
                <Route element={<Register/>} path='/register'></Route>
                <Route element={<Home/>} path='/home'></Route>
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App