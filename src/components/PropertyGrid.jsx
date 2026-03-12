
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';
import usePropertyStore from '@/store/usePropertyStore';

const PropertyGrid = () => {
  const filters = usePropertyStore((state) => state.filters);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesOperation = filters.operationType === 'all' || property.operationType === filters.operationType;
      const matchesType = filters.propertyType === 'all' || property.type === filters.propertyType;
      const matchesPrice = property.price >= filters.priceRange[0] && property.price <= filters.priceRange[1];
      const matchesLocation = !filters.location || property.location.toLowerCase().includes(filters.location.toLowerCase());

      return matchesOperation && matchesType && matchesPrice && matchesLocation;
    });
  }, [filters]);

  return (
    <section className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900">
            Propiedades Disponibles
          </h2>
          <p className="text-slate-600">
            {filteredProperties.length} {filteredProperties.length === 1 ? 'propiedad encontrada' : 'propiedades encontradas'}
          </p>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-slate-600">Ninguna propiedad coincide con tus criterios de búsqueda.</p>
            <p className="text-slate-500 mt-2">Intenta ajustar tus filtros para ver más resultados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default PropertyGrid;
