
import React from 'react';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import usePropertyStore from '@/store/usePropertyStore';
import { motion } from 'framer-motion';

const SearchFilters = () => {
  const { filters, setFilters, resetFilters } = usePropertyStore();

  const handlePriceChange = (value) => {
    setFilters({ priceRange: value });
  };

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-2xl p-6 md:p-8"
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-2">
          <Label htmlFor="operation" className="text-slate-900 flex items-center gap-2">
            <Search className="w-4 h-4 text-emerald-600" />
            Tipo de Operación
          </Label>
          <select
            id="operation"
            value={filters.operationType}
            onChange={(e) => setFilters({ operationType: e.target.value })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-slate-900 transition-all"
          >
            <option value="all">Todos</option>
            <option value="sale">En Venta</option>
            <option value="rent">En Alquiler</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="propertyType" className="text-slate-900 flex items-center gap-2">
            <Home className="w-4 h-4 text-emerald-600" />
            Tipo de Propiedad
          </Label>
          <select
            id="propertyType"
            value={filters.propertyType}
            onChange={(e) => setFilters({ propertyType: e.target.value })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-slate-900 transition-all"
          >
            <option value="all">Todos los Tipos</option>
            <option value="apartment">Apartamento</option>
            <option value="house">Casa</option>
            <option value="commercial">Comercial</option>
            <option value="land">Terreno</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            Ubicación
          </Label>
          <input
            id="location"
            type="text"
            placeholder="Ingresa ubicación..."
            value={filters.location}
            onChange={(e) => setFilters({ location: e.target.value })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-slate-900 transition-all"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-slate-900 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-600" />
            Rango de Precio
          </Label>
          <div className="pt-2">
            <Slider
              value={filters.priceRange}
              onValueChange={handlePriceChange}
              max={5000000}
              step={10000}
              className="w-full"
            />
            <div className="flex justify-between mt-2 text-sm text-slate-600">
              <span>${filters.priceRange[0].toLocaleString()}</span>
              <span>${filters.priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button
          onClick={resetFilters}
          variant="outline"
          className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 transition-all"
        >
          Restablecer Filtros
        </Button>
      </div>
    </motion.div>
  );
};

export default SearchFilters;
