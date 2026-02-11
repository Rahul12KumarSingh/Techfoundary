import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card } from '@components/ui';
import { cn } from '@utils';

/**
 * Card linking to a case study category page.
 */
const CaseStudyCard = ({ icon: Icon, title, slug, className }) => (
  <Card className={cn('group flex flex-col items-center text-center', className)}>
    <div className="w-14 h-14 rounded-2xl bg-primary-500/10 text-primary-400 flex items-center justify-center mb-4">
      <Icon size={28} />
    </div>

    <h3 className="text-lg font-semibold text-white mb-3">{title}</h3>

    <Link
      to={`/case-studies/${slug}`}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors group-hover:gap-2.5"
    >
      Read Case Study
      <ArrowRight size={14} />
    </Link>
  </Card>
);

export default CaseStudyCard;
