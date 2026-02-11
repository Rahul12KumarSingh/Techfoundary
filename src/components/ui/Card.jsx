import { cn } from '@utils';

/**
 * Generic Card shell — extends via children (Open/Closed Principle).
 * Use specialized cards (ServiceCard, ProjectCard) for domain logic.
 */

const Card = ({ children, className, hover = true, as: Tag = 'div', ...props }) => (
  <Tag
    className={cn(
      'card-base',
      hover && 'card-hover',
      className,
    )}
    {...props}
  >
    {children}
  </Tag>
);

export default Card;
