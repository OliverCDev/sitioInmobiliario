
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Bed, Bath, Square, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import usePropertyStore from '@/store/usePropertyStore';
import { useToast } from '@/components/ui/use-toast';

const PropertyCard = ({ property }) => {
  const { toggleFavorite, isFavorite } = usePropertyStore();
  const { toast } = useToast();
  const favorite = isFavorite(property.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    toggleFavorite(property.id);
    toast({
      title: favorite ? "Eliminado de favoritos" : "Añadido a favoritos",
      description: favorite 
        ? `${property.title} ha sido eliminado de tus favoritos.`
        : `${property.title} ha sido añadido a tus favoritos.`,
    });
  };

  const formatPrice = (price, operationType) => {
    if (operationType === 'rent') {
      return `$${price.toLocaleString()}/mes`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all"
    >
      <Link to={`/property/${property.id}`}>
        <div className="relative h-64 overflow-hidden">
          <img 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
            alt={property.title}
            src={property.images[0]} 
          />
          <div className="absolute top-4 left-4">
            <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {property.operationType === 'sale' ? 'En Venta' : 'En Alquiler'}
            </span>
          </div>
          <button
            onClick={handleFavoriteClick}
            className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            <Heart
              className={`w-5 h-5 ${favorite ? 'fill-red-500 text-red-500' : 'text-slate-600'}`}
            />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center text-slate-600 text-sm mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            {property.location}
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-2 hover:text-emerald-600 transition-colors">
            {property.title}
          </h3>
          
          <p className="text-2xl font-bold text-emerald-600 mb-4">
            {formatPrice(property.price, property.operationType)}
          </p>

          <div className="flex items-center justify-between text-slate-600 border-t pt-4">
            {property.bedrooms > 0 ? (
              <div className="flex items-center">
                <Bed className="w-4 h-4 mr-1" />
                <span className="text-sm">{property.bedrooms} Hab.</span>
              </div>
            ) : (
              property.type !== 'land' && property.type !== 'commercial' && (
                <div className="flex items-center">
                  <span className="text-sm">-</span>
                </div>
              )
            )}
            
            {property.bathrooms > 0 ? (
              <div className="flex items-center">
                <Bath className="w-4 h-4 mr-1" />
                <span className="text-sm">{property.bathrooms} Baños</span>
              </div>
            ) : (
              property.type !== 'land' && (
                <div className="flex items-center">
                  <span className="text-sm">-</span>
                </div>
              )
            )}

            <div className="flex items-center">
              <Square className="w-4 h-4 mr-1" />
              <span className="text-sm">{property.area.toLocaleString()} pies²</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
