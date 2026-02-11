import { cn } from '@utils';

/**
 * Step indicator card for "How We Work" process section.
 */
const StepCard = ({ step, title, description, isLast = false, className }) => (
  <div className={cn('flex gap-4', className)}>
    {/* Step number + connector */}
    <div className="flex flex-col items-center">
      <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
        {step}
      </div>
      {!isLast && <div className="w-0.5 flex-1 bg-primary-400/20 mt-2" />}
    </div>

    {/* Content */}
    <div className="pb-10">
      <h4 className="text-base font-semibold text-white">{title}</h4>
      <p className="mt-1 text-sm text-gray-400">{description}</p>
    </div>
  </div>
);

export default StepCard;
