
import React from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from '@/components/HeroSection';
import PropertyGrid from '@/components/PropertyGrid';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>LuxeEstate - Encuentra la Propiedad de tus Sueños</title>
        <meta name="description" content="Explora apartamentos de lujo, casas familiares y propiedades comerciales. Filtros de búsqueda avanzada y resultados en tiempo real." />
      </Helmet>
      <main>
        <HeroSection />
        <PropertyGrid />
      </main>
    </>
  );
};

export default HomePage;
