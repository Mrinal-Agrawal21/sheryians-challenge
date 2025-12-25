import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SignUp from '../pages/SignUp'
import LogIn from '../pages/LogIn'
import Home from '../pages/Home'
import Products from '../pages/Products'
import Users from '../pages/User'


const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user') || localStorage.getItem('currentUser') || 'null');
  return user ? children : <Navigate to="/login" replace />;
};

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<SignUp />} />
      <Route path="/login" element={<LogIn />} />
      
      <Route path="/home" element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      } />
      
      <Route path="/products" element={
        <ProtectedRoute>
          <Products />
        </ProtectedRoute>
      } />
      
      <Route path="/users" element={
        <ProtectedRoute>
          <Users />
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default AppRouter;