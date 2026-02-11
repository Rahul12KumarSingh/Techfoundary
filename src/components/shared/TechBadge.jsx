import { Badge, Card } from '@components/ui';

/**
 * A tech trend card with status, description, and best-for info.
 * Used in Home Tech Trends section.
 */
const TechBadge = ({ name, status, color = 'blue', description, bestFor }) => (
  <Card className="flex flex-col h-full">
    <div className="flex items-center gap-2 mb-3">
      <Badge color={color} size="md">
        {status}
      </Badge>
    </div>
    <h3 className="text-base font-semibold text-white mb-2">{name}</h3>
    {description && (
      <p className="text-sm text-gray-400 leading-relaxed flex-1">{description}</p>
    )}
    {bestFor && (
      <div className="mt-3 pt-3 border-t border-white/[0.06]">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Best for</span>
        <p className="mt-1 text-sm text-gray-400">{bestFor}</p>
      </div>
    )}
  </Card>
);

export default TechBadge;
