/**
 * Full-page loading spinner shown during lazy-loaded route transitions.
 */
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="relative">
      <div className="w-12 h-12 rounded-full border-4 border-dark-surface" />
      <div className="absolute top-0 left-0 w-12 h-12 rounded-full border-4 border-primary-400 border-t-transparent animate-spin" />
    </div>
  </div>
);

export default LoadingSpinner;
