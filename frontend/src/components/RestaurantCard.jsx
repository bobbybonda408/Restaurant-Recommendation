import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiStar, HiOutlineLocationMarker, HiOutlineCurrencyRupee } from 'react-icons/hi';

const RestaurantCard = ({ restaurant, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover border border-slate-100 transition-shadow group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <HiStar className="text-amber-400 text-sm" />
          <span className="text-sm font-bold text-slate-800">{restaurant.rating}</span>
        </div>
        <div className="absolute top-3 left-3 bg-brand-500 text-white text-xs font-semibold px-2.5 py-1 rounded-lg">
          {restaurant.cuisine}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-lg text-slate-900 line-clamp-1">
            {restaurant.name}
          </h3>
          {restaurant.priceRange && (
            <span className="flex items-center text-emerald-600 text-sm font-semibold shrink-0">
              <HiOutlineCurrencyRupee className="text-base" />
              {restaurant.priceRange}
            </span>
          )}
        </div>

        <div className="flex items-start gap-1.5 text-slate-500 text-sm mb-3">
          <HiOutlineLocationMarker className="text-base shrink-0 mt-0.5" />
          <p className="line-clamp-2">{restaurant.address}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
            {restaurant.distance} away
          </span>
          <Link
            to={`/restaurant/${restaurant._id}`}
            className="text-sm font-semibold text-brand-500 hover:text-brand-600 transition-colors"
          >
            View Details →
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default RestaurantCard;
