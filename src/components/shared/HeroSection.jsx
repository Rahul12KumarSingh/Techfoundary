import { Container, Button } from '@components/ui';
import HeroBackground from '@components/ui/HeroBackground';
import { cn } from '@utils';


const HeroSection = ({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  align = 'center',
  background = 'gradient', // 'gradient' | 'dots' | 'plain'
}) => {
  const bgClass = {
    gradient: 'bg-gradient-to-br from-dark via-dark-surface to-dark',
    dots: 'bg-dots bg-dark-surface',
    plain: 'bg-dark',
  }[background];

  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <section className={cn('relative overflow-hidden', bgClass)}>
      {/* 3D animated background */}
      <HeroBackground />

      <Container
        className={cn(
          'relative z-10 flex flex-col py-20 md:py-28 lg:py-32',
          alignClass,
        )}
      >
        <h1 className="max-w-4xl text-balance">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-400 leading-relaxed">
            {subtitle}
          </p>
        )}

        {(primaryCta || secondaryCta) && (
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            {primaryCta && (
              <Button to={primaryCta.path} size="lg">
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button to={secondaryCta.path} variant="outline" size="lg">
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}

      </Container>
    </section>
  );
};

export default HeroSection;
