import React, { useState } from 'react'; 
import { Routes, Route } from 'react-router-dom';
import './App.css'; 

import Header from './components/Header'; 
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="App">
      
      <Header setSearchTerm={setSearchTerm} />
      
      <main>
        <Routes>
          <Route path="/" element={ <HomePage /> } />
          
          <Route 
            path="/catalog" 
            element={ <CatalogPage searchTerm={searchTerm} /> } 
          />
          
          <Route 
            path="/product/:id" 
            element={ <ProductDetailPage /> } 
          />
          <Route 
          path="/cart" 
          element={<CartPage />} 
          />
        </Routes>
      </main>
      <Footer/>
    </div>
  );
}

export default App;