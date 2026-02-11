import { Card, Badge } from '@components/ui';
import { cn } from '@utils';

/**
 * Card for displaying project work (client + internal).
 * SRP: renders industry, challenge, outcome, and tech badges.
 */
const ProjectCard = ({
  industry,
  title,
  challenge,
  whatWeDid,
  result,
  outcome,
  problem,
  solution,
  tech = [],
  className,
}) => (
  <Card className={cn('flex flex-col', className)}>
    {industry && (
      <Badge color="blue" size="sm" className="self-start mb-4">
        {industry}
      </Badge>
    )}

    {title && <h3 className="text-lg font-semibold text-white mb-3">{title}</h3>}

    {(challenge || problem) && (
      <div className="mb-3">
        <span className="text-xs font-semibold uppercase text-gray-500 tracking-wider">
          Challenge
        </span>
        <p className="mt-1 text-sm text-gray-400">{challenge || problem}</p>
      </div>
    )}

    {(whatWeDid || solution) && (
      <div className="mb-3">
        <span className="text-xs font-semibold uppercase text-gray-500 tracking-wider">
          What We Did
        </span>
        <p className="mt-1 text-sm text-gray-400">{whatWeDid || solution}</p>
      </div>
    )}

    {(result || outcome) && (
      <div className="mb-4">
        <span className="text-xs font-semibold uppercase text-gray-500 tracking-wider">
          Result
        </span>
        <p className="mt-1 text-sm font-medium text-accent-400">{result || outcome}</p>
      </div>
    )}

    {tech.length > 0 && (
      <div className="mt-auto pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
        {tech.map((t) => (
          <Badge key={t} size="sm" color="gray">
            {t}
          </Badge>
        ))}
      </div>
    )}
  </Card>
);

export default ProjectCard;
