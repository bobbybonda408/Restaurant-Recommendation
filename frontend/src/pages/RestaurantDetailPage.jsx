import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiStar,
  HiOutlineLocationMarker,
  HiOutlinePhone,
  HiOutlineClock,
  HiArrowLeft,
  HiOutlineCurrencyRupee,
} from 'react-icons/hi';
import LoadingSpinner from '../components/LoadingSpinner';
import { getRestaurantById } from '../services/api';

const RestaurantDetailPage = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        setIsLoading(true);
        const response = await getRestaurantById(id);
        setRestaurant(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load restaurant details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRestaurant();
  }, [id]);

  if (isLoading) {
    return <LoadingSpinner message="Loading restaurant details..." />;
  }

  if (error || !restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-red-600 mb-4">{error || 'Restaurant not found'}</p>
        <Link to="/" className="text-brand-500 hover:text-brand-600 font-medium">
          ← Back to search
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <Link
        to="/home"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-brand-500 font-medium mb-6 transition-colors"
      >
        <HiArrowLeft />
        Back to results
      </Link>

      <div className="bg-white rounded-2xl overflow-hidden shadow-card border border-slate-100">
        <div className="relative h-64 sm:h-80 lg:h-96">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="inline-block bg-brand-500 text-white text-sm font-semibold px-3 py-1 rounded-lg mb-3">
              {restaurant.cuisine}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              {restaurant.name}
            </h1>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-xl">
              <HiStar className="text-amber-500 text-lg" />
              <span className="font-bold">{restaurant.rating}</span>
              <span className="text-sm text-amber-600">/ 5.0</span>
            </div>
            {restaurant.priceRange && (
              <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl">
                <HiOutlineCurrencyRupee className="text-lg" />
                <span className="font-semibold">{restaurant.priceRange}</span>
              </div>
            )}
            <div className="flex items-center gap-2 bg-brand-50 text-brand-700 px-4 py-2 rounded-xl">
              <span className="font-semibold">{restaurant.distance} away</span>
            </div>
          </div>

          {restaurant.description && (
            <p className="text-slate-600 leading-relaxed mb-8 text-lg">
              {restaurant.description}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
              <HiOutlineLocationMarker className="text-brand-500 text-xl shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                  Address
                </p>
                <p className="text-slate-800">{restaurant.address}</p>
              </div>
            </div>

            {restaurant.phone && (
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                <HiOutlinePhone className="text-brand-500 text-xl shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                    Phone
                  </p>
                  <p className="text-slate-800">{restaurant.phone}</p>
                </div>
              </div>
            )}

            {restaurant.hours && (
              <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl sm:col-span-2">
                <HiOutlineClock className="text-brand-500 text-xl shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                    Hours
                  </p>
                  <p className="text-slate-800">{restaurant.hours}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RestaurantDetailPage;
