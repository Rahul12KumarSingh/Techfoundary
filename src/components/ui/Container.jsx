import { cn } from '@utils';

/**
 * Constrains content to the 1200px max-width design system.
 * Accepts padding overrides.
 */
const Container = ({ children, className, as: Tag = 'div', ...props }) => (
  <Tag className={cn('container-main', className)} {...props}>
    {children}
  </Tag>
);

export default Container;
