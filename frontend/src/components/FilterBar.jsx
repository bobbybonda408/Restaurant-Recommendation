import { motion } from 'framer-motion';
import { HiOutlineFilter } from 'react-icons/hi';

const FilterBar = ({ filters, onFilterChange, cuisines }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm"
    >
      <div className="flex items-center gap-2 mb-3">
        <HiOutlineFilter className="text-brand-500" />
        <span className="text-sm font-semibold text-slate-700">Filters</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Cuisine</label>
          <select
            value={filters.cuisine}
            onChange={(e) => onFilterChange('cuisine', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"
          >
            <option value="">All Cuisines</option>
            <option value="Japanese">Japanese</option>
            <option value="Arabian">Arabian</option>
            <option value="Seafood">Sea-Food</option>
            <option value="Hyderabadi">Hyderabadi</option>
            <option value="Fast-Foods && Indian-Foods">Fast-Foods && Indian-Foods</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Indian">Indian</option>
            <option value="Mexican">Mexican</option>
            <option value="French">French</option>
            <option value="Chinese">Chinese</option>
            <option value="Mediterranean">Mediterranean</option>
            
            {cuisines.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Min Rating</label>
          <select
            value={filters.minRating}
            onChange={(e) => onFilterChange('minRating', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"
          >
            <option value="">Any Rating</option>
            <option value="4.5">4.5+</option>
            <option value="4.0">4.0+</option>
            <option value="3.5">3.5+</option>
            {cuisines.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Price Range</label>
          <select
            value={filters.priceRange}
            onChange={(e) => onFilterChange('priceRange', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"
          >
            <option value="">Any Price</option>
            <option value="2000">2000 — Budget</option>
            <option value="2500">2500 — Moderate</option>
            <option value="3000">3000 — Upscale</option>
            <option value="3500">3500 — Fine Dining</option>
          </select>
        </div>
      </div>
    </motion.div>
  );
};

export default FilterBar;
