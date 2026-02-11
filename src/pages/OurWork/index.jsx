import { HeroSection, ProjectCard, CTABlock } from '@components/shared';
import { Container, SectionHeading, AnimateOnScroll } from '@components/ui';
import { CLIENT_PROJECTS, INTERNAL_PROJECTS } from '@constants';

/* ================================================================
   PAGE 3 — OUR WORK
   4 frames: Hero · Client Work · Internal Projects · CTA
   ================================================================ */

const OurWork = () => (
  <>
    <HeroSection
      title="Real Work. Real Systems. Real Outcomes."
      subtitle="A selection of client engagements and internal experiments — NDA-safe and outcomes-focused."
      background="gradient"
    />

    {/* Client Work */}
    <section className="section-padding bg-dark">
      <Container>
        <SectionHeading
          tag="Client Work"
          title="What We've Delivered"
          subtitle="NDA-safe summaries of real engagements across AI, cloud, and IoT."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CLIENT_PROJECTS.map((project, idx) => (
            <AnimateOnScroll key={project.id} delay={idx * 120}>
              <ProjectCard {...project} className="h-full" />
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    {/* Internal Projects */}
    <section className="section-padding bg-dark-surface">
      <Container>
        <SectionHeading
          tag="Experiments"
          title="Internal Projects & Tech Experiments"
          subtitle="Tools and systems we've built to explore ideas and solve recurring problems."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {INTERNAL_PROJECTS.map((project, idx) => (
            <AnimateOnScroll key={project.id} delay={idx * 120}>
              <ProjectCard {...project} className="h-full" />
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    <CTABlock
      title="Have a similar problem?"
      subtitle="Let us discuss how we can help."
      buttonLabel="Discuss a Similar Problem"
    />
  </>
);

export default OurWork;
