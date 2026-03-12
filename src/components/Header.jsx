
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FavoritesModal from '@/components/FavoritesModal';
import usePropertyStore from '@/store/usePropertyStore';

const Header = () => {
  const [showFavorites, setShowFavorites] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const favorites = usePropertyStore((state) => state.favorites);

  return (
    <>
      <header className="bg-slate-900 text-white sticky top-0 z-40 shadow-lg">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold"
              >
                <span className="text-emerald-600">Luxe</span>Estate
              </motion.div>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="hover:text-emerald-600 transition-colors">
                Propiedades
              </Link>
              <button
                onClick={() => setShowFavorites(true)}
                className="flex items-center space-x-2 hover:text-emerald-600 transition-colors relative"
              >
                <Heart className="w-5 h-5" />
                <span>Favoritos</span>
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-emerald-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4 space-y-4"
              >
                <Link
                  to="/"
                  className="block hover:text-emerald-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Propiedades
                </Link>
                <button
                  onClick={() => {
                    setShowFavorites(true);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center space-x-2 hover:text-emerald-600 transition-colors relative"
                >
                  <Heart className="w-5 h-5" />
                  <span>Favoritos</span>
                  {favorites.length > 0 && (
                    <span className="bg-emerald-600 text-white text-xs rounded-full px-2 py-1 ml-2">
                      {favorites.length}
                    </span>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <FavoritesModal open={showFavorites} onClose={() => setShowFavorites(false)} />
    </>
  );
};

export default Header;
