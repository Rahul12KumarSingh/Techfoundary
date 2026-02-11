import { cn } from '@utils';

/**
 * Reusable Badge component for tech tags, status indicators, etc.
 * Follows Single Responsibility — only renders a styled label.
 */

const COLOR_MAP = {
  blue: 'bg-primary-500/10 text-primary-400 border-primary-400/20',
  green: 'bg-accent-500/10 text-accent-400 border-accent-400/20',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-400/20',
  gray: 'bg-white/5 text-gray-300 border-white/10',
  red: 'bg-red-500/10 text-red-400 border-red-400/20',
};

const SIZE_MAP = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

const Badge = ({ children, color = 'blue', size = 'md', className }) => (
  <span
    className={cn(
      'inline-flex items-center font-medium rounded-full border',
      COLOR_MAP[color],
      SIZE_MAP[size],
      className,
    )}
  >
    {children}
  </span>
);

export default Badge;
