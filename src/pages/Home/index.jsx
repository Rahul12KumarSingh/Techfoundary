import { HeroSection, ServiceCard, StepCard, ProjectCard, TechBadge, CTABlock } from '@components/shared';
import { Container, SectionHeading, Card, AnimateOnScroll } from '@components/ui';
import {
  CTA_PRIMARY,
  CTA_SECONDARY,
  STARTUP_PROBLEMS,
  SERVICES_SUMMARY,
  HOW_WE_WORK_STEPS,
  TECH_TRENDS,
  CLIENT_PROJECTS,
} from '@constants';


const Home = () => (
  <>
    {/* -------- Frame 1: Hero  Section start -------- */}
    <HeroSection
      title="Turn Your Idea into a Production-Ready System"
      subtitle="AI agents, chatbots, GenAI, cloud, frontend, and backend — we help startups design and build real systems that scale, perform, and stay cost-efficient from day one."
      primaryCta={CTA_PRIMARY}
      secondaryCta={CTA_SECONDARY}
    />

    {/* -------- Frame 1: Hero  Section end -------- */}
    <section className="section-padding bg-dark">
      <Container>

        <SectionHeading
          tag="Sound Familiar?"
          title="The Problems Startups Keep Running Into"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STARTUP_PROBLEMS.map(({ id, icon: Icon, title, description }, idx) => (
            <AnimateOnScroll key={id} delay={idx * 100}>
              <Card className="h-full text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-400">{description}</p>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>

      </Container>
    </section>

    <section className="section-padding bg-dark-surface">
      <Container>
        <SectionHeading
          tag="Our Services"
          title="What We Do"
          subtitle="End-to-end technical support for startup teams — from architecture to production."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_SUMMARY.map((service, idx) => (
            <AnimateOnScroll key={service.id} delay={idx * 100}>
              <ServiceCard {...service} className="h-full" />
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    <section className="section-padding bg-dark">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
          <SectionHeading
           tag="Our Process"
           title="How We Work"
           subtitle="A practical execution model that turns ideas into reliable, production-ready systems."
           align="left"
          />

          </div>
          <div>
            {HOW_WE_WORK_STEPS.map((s, idx) => (
              <StepCard
                key={s.step}
                {...s}
                isLast={idx === HOW_WE_WORK_STEPS.length - 1}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>

    <section className="section-padding bg-dark-surface">
      <Container>
        <SectionHeading
          tag="Our Work"
          title="What We've Built & Reviewed"
          subtitle="Real engagements, NDA-safe summaries, measurable outcomes."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CLIENT_PROJECTS.map((project, idx) => (
            <AnimateOnScroll key={project.id} delay={idx * 120}>
              <ProjectCard {...project} className="h-full" />
            </AnimateOnScroll>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="/work"
            className="text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
          >
            View All Work →
          </a>
        </div>
      </Container>
    </section>

    <section className="section-padding bg-dark">
      <Container>
       <SectionHeading
        tag="Tech Radar"
        title="Tech We Actively Work With"
        subtitle="Our practical view on what is working today, what is maturing, and what should be used with caution."
       />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECH_TRENDS.map((trend, idx) => (
            <AnimateOnScroll key={trend.name} delay={idx * 100}>
              <TechBadge {...trend} />
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

   <CTABlock
    title="Need clarity before you build or scale?"
    subtitle="We review your system and provide a clear, execution-ready plan — no unnecessary complexity."
    buttonLabel="Get a Clear Tech Plan"
   />
  </>
);

export default Home;
