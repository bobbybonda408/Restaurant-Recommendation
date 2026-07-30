import { motion } from 'framer-motion';
import { HiOutlineSearch, HiOutlineLocationMarker } from 'react-icons/hi';

const SearchBar = ({ location, onLocationChange, onSearch, isLoading }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  const suggestions = ['Vishakapatnam', 'Hyderabad', 'Vijayanagaram', 'Srikakulam', 'S Kota', 'Maddilapalem'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="w-full max-w-3xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-brand-500/30 focus-within:border-brand-400 transition-all">
          <div className="pl-5 text-slate-400">
            <HiOutlineLocationMarker className="text-xl" />
          </div>
          <input
            type="text"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder="Enter city, area, ZIP code, or address..."
            className="flex-1 px-4 py-4 text-slate-800 placeholder-slate-400 outline-none text-base"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !location.trim()}
            className="m-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl flex items-center gap-2 transition-colors"
          >
            <HiOutlineSearch className="text-lg" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2 mt-4 justify-center">
        <span className="text-xs text-slate-500 self-center">Try:</span>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => {
              onLocationChange(suggestion);
            }}
            className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-full text-slate-600 hover:border-brand-400 hover:text-brand-600 transition-colors"
          >
            {suggestion}
          </button>
        ))}
        <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl mb-4"
            style={{fontSize:"40px", marginTop:"30px", marginBottom:"0px"}}
          >
            Turning Every Visit
            <br />
            <span className="text-brand-100" >into Delightful Experience</span>
          </motion.p>
      </div>
    </motion.div>
  );
};

export default SearchBar;
