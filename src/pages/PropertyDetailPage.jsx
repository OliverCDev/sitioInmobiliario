
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Heart, Bed, Bath, Square, MapPin, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ContactForm from '@/components/ContactForm';
import MortgageCalculator from '@/components/MortgageCalculator';
import usePropertyStore from '@/store/usePropertyStore';
import { useToast } from '@/components/ui/use-toast';
import { properties } from '@/data/properties';

const PropertyDetailPage = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const { toggleFavorite, isFavorite } = usePropertyStore();
  const { toast } = useToast();
  const favorite = property ? isFavorite(property.id) : false;

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Propiedad no encontrada</h2>
        <Link to="/" className="text-emerald-600 hover:underline mt-4 inline-block">
          Volver al inicio
        </Link>
      </div>
    );
  }

  const handleFavoriteClick = () => {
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
    <>
      <Helmet>
        <title>{property.title} - LuxeEstate</title>
        <meta name="description" content={property.description} />
      </Helmet>

      <main className="bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <Link to="/" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a propiedades
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <div className="relative h-96">
                  <img 
                    className="w-full h-full object-cover" 
                    alt={property.title}
                    src={property.images[selectedImage]} 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {property.operationType === 'sale' ? 'En Venta' : 'En Alquiler'}
                    </span>
                  </div>
                  <button
                    onClick={handleFavoriteClick}
                    className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    <Heart
                      className={`w-6 h-6 ${favorite ? 'fill-red-500 text-red-500' : 'text-slate-600'}`}
                    />
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-2 p-4">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative h-20 rounded-lg overflow-hidden ${
                        selectedImage === index ? 'ring-2 ring-emerald-600' : ''
                      }`}
                    >
                      <img 
                        className="w-full h-full object-cover hover:scale-110 transition-transform" 
                        alt={`${property.title} vista ${index + 1}`}
                        src={image} 
                      />
                    </button>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white rounded-lg shadow-lg p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">
                      {property.title}
                    </h1>
                    <div className="flex items-center text-slate-600">
                      <MapPin className="w-5 h-5 mr-2" />
                      {property.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-emerald-600">
                      {formatPrice(property.price, property.operationType)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 py-4 border-y">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center">
                      <Bed className="w-5 h-5 mr-2 text-emerald-600" />
                      <span className="text-slate-900 font-semibold">{property.bedrooms} Habitaciones</span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <Bath className="w-5 h-5 mr-2 text-emerald-600" />
                    <span className="text-slate-900 font-semibold">{property.bathrooms} Baños</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="w-5 h-5 mr-2 text-emerald-600" />
                    <span className="text-slate-900 font-semibold">{property.area} pies²</span>
                  </div>
                </div>

                <div className="mt-6">
                  <h2 className="text-xl font-bold text-slate-900 mb-3">Descripción</h2>
                  <p className="text-slate-600 leading-relaxed">{property.description}</p>
                </div>

                <div className="mt-6">
                  <h2 className="text-xl font-bold text-slate-900 mb-3">Características</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-emerald-600 mr-2" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="space-y-6">
              <ContactForm propertyTitle={property.title} />
              {property.operationType === 'sale' && (
                <MortgageCalculator propertyPrice={property.price} />
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default PropertyDetailPage;
