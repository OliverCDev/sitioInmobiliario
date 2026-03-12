
import React from 'react';
import { Helmet } from 'react-helmet';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import HomePage from '@/pages/HomePage';
import PropertyDetailPage from '@/pages/PropertyDetailPage';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <Router>
      <Helmet>
        <title>LuxeEstate - Plataforma Inmobiliaria Premium</title>
        <meta name="description" content="Descubre propiedades de lujo, apartamentos y bienes raíces comerciales. Encuentra la casa de tus sueños con nuestras herramientas de búsqueda avanzada." />
      </Helmet>
      <div className="min-h-screen bg-slate-50">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
