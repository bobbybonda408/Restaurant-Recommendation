import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineLocationMarker } from 'react-icons/hi';

const Header = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center group-hover:bg-brand-600 transition-colors">
              <HiOutlineLocationMarker className="text-white text-xl" />
            </div>
            <span className="font-display font-bold text-xl text-slate-900">
              Dine<span className="text-brand-500">Finder</span>
            </span>
          </Link>
          <nav className="hidden sm:flex items-center gap-6">
            <Link
              to="/home"
              className="text-sm font-medium text-slate-600 hover:text-brand-500 transition-colors"
            >
              Search
            </Link>
          </nav>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
