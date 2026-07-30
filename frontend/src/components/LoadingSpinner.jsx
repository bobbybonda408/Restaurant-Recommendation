import { motion } from 'framer-motion';

const LoadingSpinner = ({ message = 'Finding restaurants near you...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <motion.div
        className="w-12 h-12 border-4 border-brand-200 border-t-brand-500 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <p className="mt-4 text-slate-500 text-sm font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
