import React, { useState } from 'react'; 
import { Routes, Route } from 'react-router-dom';
import './App.css'; 

import Header from './components/Header'; 
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import SuccessPage from './pages/SuccessPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="App">
      
      <Header setSearchTerm={setSearchTerm} />
      
      <main>
        <Routes>
          <Route 
            path="/login" 
            element={<LoginPage />} 
          />
          <Route 
            path="/signup" 
            element={<SignUpPage />} 
          />

          <Route path="/" element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } />
          
          <Route 
            path="/catalog" 
            element={
              <ProtectedRoute>
                <CatalogPage searchTerm={searchTerm} />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/product/:id" 
            element={
              <ProtectedRoute>
                <ProductDetailPage />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/cart" 
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/checkout" 
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/success" 
            element={
              <ProtectedRoute>
                <SuccessPage />
              </ProtectedRoute>
            } 
          />

        </Routes>
      </main>
      <Footer/>
    </div>
  );
}

export default App;