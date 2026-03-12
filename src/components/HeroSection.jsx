
import React from 'react';
import { motion } from 'framer-motion';
import SearchFilters from '@/components/SearchFilters';

const HeroSection = () => {
  return (
    <section className="relative bg-slate-900 text-white py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img 
          className="w-full h-full object-cover" 
          alt="Fondo de bienes raíces de lujo"
         src="https://res.cloudinary.com/ds07blcij/image/upload/v1763762847/fondoBienesRaices_ujkjgb.jpg" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Encuentra la <span className="text-emerald-600">Propiedad de tus Sueños</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Descubre casas de lujo, apartamentos y espacios comerciales en ubicaciones privilegiadas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <SearchFilters />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
