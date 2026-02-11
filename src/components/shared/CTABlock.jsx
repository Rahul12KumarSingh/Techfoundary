import { Container, Button } from '@components/ui';
import { cn } from '@utils';

/**
 * Reusable Call-to-Action block used across multiple pages.
 */
const CTABlock = ({
  title,
  subtitle,
  buttonLabel = 'Book Free Review',
  buttonTo = '/contact',
  variant = 'primary', // 'primary' | 'dark'
  className,
}) => {
  const styles = {
    primary: 'bg-gradient-to-r from-primary-600 to-accent-600 text-white',
    dark: 'bg-dark-surface text-white border-t border-b border-white/[0.06]',
  }[variant];

  return (
    <section className={cn('py-16 md:py-24', styles, className)}>
      <Container className="text-center">
        <h2 className="text-white text-balance">{title}</h2>
        {subtitle && (
          <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">{subtitle}</p>
        )}
        <div className="mt-8">
          <Button to={buttonTo} variant="white" size="lg">
            {buttonLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default CTABlock;
