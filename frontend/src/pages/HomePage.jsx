import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import RestaurantList from '../components/RestaurantList';
import LoadingSpinner from '../components/LoadingSpinner';
import { searchRestaurants, getAllRestaurants, getCuisines } from '../services/api';

const HomePage = () => {
  const [location, setLocation] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const [searchLocation, setSearchLocation] = useState('');
  const [cuisines, setCuisines] = useState([]);
  const [filters, setFilters] = useState({
    cuisine: '',
    minRating: '',
    priceRange: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  
  

  const handleSearch = useCallback(async () => {
    if (!location.trim()) return;

    setIsLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const params = { location: location.trim() };
      if (filters.cuisine) params.cuisine = filters.cuisine;
      if (filters.minRating) params.minRating = filters.minRating;
      if (filters.priceRange) params.priceRange = filters.priceRange;

      const response = await searchRestaurants(params);
      setRestaurants(response.data);
      setSearchLocation(response.searchLocation);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to search restaurants. Please try again.');
      setRestaurants([]);
    } finally {
      setIsLoading(false);
    }
  }, [location, filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-500 via-brand-600 to-orange-700 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl mb-4"
          >
            Find Your Next
            <br />
            <span className="text-brand-100">Favorite Restaurant</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-brand-100 text-lg sm:text-xl mb-10 max-w-2xl mx-auto"
          >
            Search by city, neighborhood, ZIP code, or address to discover top-rated dining nearby.
          </motion.p>

          <SearchBar
            location={location}
            onLocationChange={setLocation}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
        </div>
      </section>

      {/* Results Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {hasSearched && (
          <div className="mb-8">
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              cuisines={cuisines}
            />
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="mt-3 text-sm text-brand-500 hover:text-brand-600 font-medium disabled:opacity-50"
            >
              Apply filters
            </button>
          </div>
        )}

        {/* {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-8 text-sm"
          >
            {error}
          </motion.div>
        )} */}

        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <RestaurantList
            restaurants={restaurants}
            searchLocation={hasSearched ? searchLocation : ''}
          />
        )}
      </section>
    </div>
  );
};

export default HomePage;
