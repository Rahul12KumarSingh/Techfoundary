import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card } from '@components/ui';
import { cn } from '@utils';

/**
 * Card for service summaries (Home "What We Do" + Services page).
 * SRP: renders one service with icon, description, and link.
 */
const ServiceCard = ({ icon: Icon, title, description, link, className }) => (
  <Card className={cn('group flex flex-col', className)}>
    <div className="w-12 h-12 rounded-xl bg-primary-500/10 text-primary-400 flex items-center justify-center mb-5">
      <Icon size={24} />
    </div>

    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>

    <p className="text-sm text-gray-400 leading-relaxed flex-1">{description}</p>

    {link && (
      <Link
        to={link}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors group-hover:gap-2.5"
      >
        Learn more
        <ArrowRight size={14} className="transition-all" />
      </Link>
    )}
  </Card>
);

export default ServiceCard;
