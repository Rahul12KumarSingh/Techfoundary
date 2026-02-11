import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@utils';

/**
 * Polymorphic Button — renders as <button>, <a>, or <Link>
 * following the Open/Closed Principle via `variant` and `size` props.
 */

const VARIANT_CLASSES = {
  primary:
    'bg-primary-600 text-white hover:bg-primary-500 focus-visible:ring-primary-500 shadow-lg shadow-primary-600/20',
  secondary:
    'bg-accent-500 text-white hover:bg-accent-400 focus-visible:ring-accent-400 shadow-lg shadow-accent-500/20',
  outline:
    'border-2 border-primary-400/50 text-primary-400 hover:bg-primary-400/10 focus-visible:ring-primary-500',
  ghost:
    'text-primary-400 hover:bg-primary-400/10 focus-visible:ring-primary-500',
  white:
    'bg-white text-dark hover:bg-gray-100 focus-visible:ring-white shadow-lg',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      to,
      href,
      className,
      disabled = false,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center gap-2 font-medium rounded-xl',
      'transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      VARIANT_CLASSES[variant],
      SIZE_CLASSES[size],
      className,
    );

    /* Internal link */
    if (to) {
      return (
        <Link ref={ref} to={to} className={baseClasses} {...props}>
          {children}
        </Link>
      );
    }

    /* External link */
    if (href) {
      return (
        <a
          ref={ref}
          href={href}
          className={baseClasses}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
        </a>
      );
    }

    /* Button */
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={baseClasses}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
export default Button;
