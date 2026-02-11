import { cn } from '@utils';
import { useIntersectionObserver } from '@hooks';

/**
 * Wrapper that animates children into view on scroll.
 * Encapsulates intersection observer logic (SRP).
 */
const AnimateOnScroll = ({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}) => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <Tag
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
        className,
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

export default AnimateOnScroll;
