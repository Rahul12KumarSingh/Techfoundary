import { HeroSection, CTABlock } from '@components/shared';
import { Container, SectionHeading, Card, Badge, AnimateOnScroll } from '@components/ui';
import { ABOUT_VALUES, TEAM_SKILLS } from '@constants';

/* ================================================================
   PAGE 6 — ABOUT
   3 frames: Who We Are · Values · Team Skills
   ================================================================ */

const About = () => (
  <>
    <HeroSection
      title="We Are Engineers Helping Startups Avoid Expensive Technical Mistakes"
      subtitle="Not a dev shop. Not a consulting firm. We are the experienced technical co-founders you wish you had."
      background="gradient"
    />

    {/* Values */}
    <section className="section-padding bg-dark">
      <Container>
        <SectionHeading
          tag="Our Principles"
          title="What We Stand For"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {ABOUT_VALUES.map(({ title, description }, idx) => (
            <AnimateOnScroll key={title} delay={idx * 100}>
              <Card className="h-full">
                <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-400">{description}</p>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    {/* Team Skills */}
    <section className="section-padding bg-dark-surface">
      <Container>
        <SectionHeading
          tag="Capabilities"
          title="What We are Good At"
          subtitle="Deep expertise across the stack — from backend systems to AI pipelines."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {TEAM_SKILLS.map(({ area, tags }, idx) => (
            <AnimateOnScroll key={area} delay={idx * 100}>
              <Card className="h-full">
                <h3 className="text-base font-semibold text-white mb-4">{area}</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge key={tag} size="sm" color="gray">{tag}</Badge>
                  ))}
                </div>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    <CTABlock
      title="Let us work together"
      subtitle="We would love to learn about your startup and see how we can help."
      variant="dark"
    />
  </>
);

export default About;
