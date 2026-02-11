import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import { CTABlock } from '@components/shared';
import { Container, Badge, AnimateOnScroll } from '@components/ui';
import HeroBackground from '@components/ui/HeroBackground';
import { CASE_STUDIES } from '@constants';

/* ================================================================
   PAGE 4b — CASE STUDY DETAIL (template page)
   Sections: Problem Context · Why Trending · Tools Used ·
             Common Mistakes · When NOT to Use · Recommendation
   ================================================================ */

const SectionBlock = ({ icon: Icon, iconColor, title, children }) => (
  <AnimateOnScroll>
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconColor}`}>
          <Icon size={18} />
        </div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      {children}
    </div>
  </AnimateOnScroll>
);

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const study = CASE_STUDIES.find((s) => s.slug === slug);

  if (!study) {
    return (
      <Container className="py-32 text-center">
        <h2>Case Study Not Found</h2>
        <p className="mt-4 text-gray-400">
          The case study you are looking for does not exist.
        </p>
        <Link
          to="/case-studies"
          className="mt-6 inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium"
        >
          <ArrowLeft size={16} />
          Back to Case Studies
        </Link>
      </Container>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-dark-surface to-dark py-16 md:py-24">
        <HeroBackground />
        <Container className="relative z-10">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 font-medium mb-8"
          >
            <ArrowLeft size={16} />
            All Case Studies
          </Link>
          <Badge color="blue" className="mb-4">{study.category}</Badge>
          <h1 className="max-w-3xl">{study.title}</h1>
        </Container>
      </section>

      {/* Content */}
      <section className="section-padding bg-dark">
        <Container className="max-w-3xl">
          {/* 1. Problem Context */}
          <SectionBlock
            icon={Lightbulb}
            iconColor="bg-amber-500/10 text-amber-400"
            title="Problem Context"
          >
            <p className="text-gray-400 leading-relaxed">{study.problemContext}</p>
          </SectionBlock>

          {/* 2. Why This Tech Is Trending */}
          <SectionBlock
            icon={Lightbulb}
            iconColor="bg-primary-500/10 text-primary-400"
            title="Why This Tech Is Trending"
          >
            <p className="text-gray-400 leading-relaxed">{study.whyTrending}</p>
          </SectionBlock>

          {/* 3. Tools Used */}
          <SectionBlock
            icon={CheckCircle}
            iconColor="bg-accent-500/10 text-accent-400"
            title="Tools Used"
          >
            <div className="flex flex-wrap gap-2">
              {study.toolsUsed.map((tool) => (
                <Badge key={tool} color="gray" size="md">{tool}</Badge>
              ))}
            </div>
          </SectionBlock>

          {/* 4. Common Mistakes */}
          <SectionBlock
            icon={XCircle}
            iconColor="bg-red-500/10 text-red-400"
            title="Common Mistakes"
          >
            <ul className="space-y-2">
              {study.commonMistakes.map((m) => (
                <li key={m} className="flex items-start gap-2 text-sm text-gray-400">
                  <XCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
                  {m}
                </li>
              ))}
            </ul>
          </SectionBlock>

          {/* 5. When NOT to Use */}
          <SectionBlock
            icon={XCircle}
            iconColor="bg-amber-500/10 text-amber-400"
            title="When NOT to Use"
          >
            <ul className="space-y-2">
              {study.whenNotToUse.map((w) => (
                <li key={w} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="text-amber-400 mt-0.5 shrink-0">⚠️</span>
                  {w}
                </li>
              ))}
            </ul>
          </SectionBlock>

          {/* 6. Our Recommendation */}
          <SectionBlock
            icon={CheckCircle}
            iconColor="bg-accent-500/10 text-accent-400"
            title="Our Recommendation"
          >
            <div className="p-5 bg-accent-500/10 border border-accent-400/20 rounded-xl">
              <p className="text-accent-300 font-medium leading-relaxed">
                {study.recommendation}
              </p>
            </div>
          </SectionBlock>
        </Container>
      </section>

      <CTABlock
        title="Need expert guidance on this topic?"
        buttonLabel="Get Expert Advice"
      />
    </>
  );
};

export default CaseStudyDetail;
