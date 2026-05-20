import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import Dashboard from './pages/Dashboard'
import AddProduct from './pages/AddProduct'
import ListProduct from './pages/ListProduct'
import './App.css'

function App() {
  return (
    <div className="admin-layout">
      <Navbar />
      <div className="admin-body">
        <Sidebar />
        <main className="admin-main">
          <Routes>
            <Route path="/"            element={<Dashboard />} />
            <Route path="/addproduct"  element={<AddProduct />} />
            <Route path="/listproduct" element={<ListProduct />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
