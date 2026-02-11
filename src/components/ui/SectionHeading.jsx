import { cn } from '@utils';

const SectionHeading = ({
  title,
  subtitle,
  align = 'center',
  className,
  tag,
}) => {
  const alignClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  }[align];

  return (
    <div className={cn('max-w-2xl mb-12 md:mb-16', alignClass, className)}>
      {tag && (
        <span className="inline-block mb-3 px-4 py-1.5 text-sm font-semibold text-primary-400 bg-primary-500/10 rounded-full border border-primary-400/20">
          {tag}
        </span>
      )}
      <h2 className="text-balance">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-400">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionHeading;
