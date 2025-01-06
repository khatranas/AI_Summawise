import React from 'react'
import { Login } from './pages/Login'
import { Home } from './pages/Home'
import Adminlayout from './layout/AdminLayout'
import { Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <Routes>
      <Route element={<Adminlayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  )
}
