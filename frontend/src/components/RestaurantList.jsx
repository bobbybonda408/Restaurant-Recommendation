import { motion } from 'framer-motion';
import RestaurantCard from './RestaurantCard';

const RestaurantList = ({ restaurants, searchLocation }) => {
  if (!restaurants.length) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <div className="text-6xl mb-4">🍽️</div>
        <h3 className="font-display font-bold text-xl text-slate-800 mb-2">No restaurants found</h3>
        <p className="text-slate-500">
          Try a different location or adjust your filters.
        </p>
      </motion.div>
    );
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6"
      >
        <h2 className="font-display font-bold text-2xl text-slate-900">
          {searchLocation ? `Restaurants near ${searchLocation}` : 'Featured Restaurants'}
        </h2>
        <p className="text-slate-500 mt-1">
          {restaurants.length} restaurant{restaurants.length === 1 ? 's' : ''} found, sorted by distance
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((restaurant, index) => (
          <RestaurantCard key={restaurant._id} restaurant={restaurant} index={index} />
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;
