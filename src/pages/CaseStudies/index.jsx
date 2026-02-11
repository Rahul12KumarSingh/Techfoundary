import { HeroSection, CaseStudyCard, CTABlock } from '@components/shared';
import { Container, SectionHeading, AnimateOnScroll } from '@components/ui';
import { CASE_STUDY_CATEGORIES } from '@constants';

/* ================================================================
   PAGE 4 — CASE STUDIES (listing)
   3 frames: Hero · Categories · CTA
   ================================================================ */

const CaseStudies = () => (
  <>
    <HeroSection
      title="How Modern Tech Is Solving Startup Problems"
      subtitle="Deep dives into the technologies and patterns we use — with honest recommendations on when to use (and when not to use) each one."
      background="dots"
    />

    {/* Categories */}
    <section className="section-padding bg-dark">
      <Container>
        <SectionHeading
          tag="Explore"
          title="Case Study Categories"
          subtitle="Pick a topic to see our detailed analysis, architecture patterns, and recommendations."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CASE_STUDY_CATEGORIES.map((cat, idx) => (
            <AnimateOnScroll key={cat.id} delay={idx * 100}>
              <CaseStudyCard {...cat} className="h-full" />
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    <CTABlock
      title="Want expert advice on your tech choices?"
      buttonLabel="Get Expert Advice"
      variant="dark"
    />
  </>
);

export default CaseStudies;
