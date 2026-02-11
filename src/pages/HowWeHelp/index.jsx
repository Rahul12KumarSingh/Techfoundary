import { CheckCircle, ArrowRight } from 'lucide-react';
import { HeroSection, CTABlock } from '@components/shared';
import { Container, SectionHeading, Card, Badge, AnimateOnScroll } from '@components/ui';
import { STARTUP_STAGES, WHAT_YOU_GET, ENGAGEMENT_TIMELINE } from '@constants';

/* ================================================================
   PAGE 5 — HOW WE HELP STARTUPS
   3 frames: Startup Stages · What You Get · Engagement Timeline
   ================================================================ */

const HowWeHelp = () => (
  <>
    <HeroSection
      title="How We Help Startups at Every Stage"
      subtitle="Whether you are pre-MVP or scaling to millions — we meet you where you are."
      background="gradient"
    />

    {/* Startup Stages */}
    <section className="section-padding bg-dark">
      <Container>
        <SectionHeading
          tag="Your Stage"
          title="Where Are You?"
          subtitle="Different stages bring different challenges. Here's how we help at each one."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {STARTUP_STAGES.map(({ id, icon: Icon, title, problems, howWeHelp }, idx) => (
            <AnimateOnScroll key={id} delay={idx * 120}>
              <Card className="h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 text-primary-400 flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>

                <div className="mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Typical Problems
                  </span>
                  <ul className="mt-2 space-y-1.5">
                    {problems.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-red-400 mt-0.5">•</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-4 border-t border-white/[0.06]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    How We Help
                  </span>
                  <ul className="mt-2 space-y-1.5">
                    {howWeHelp.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-accent-400">
                        <CheckCircle size={14} className="mt-0.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    {/* What You Get */}
    <section className="section-padding bg-dark-surface">
      <Container>
        <SectionHeading
          tag="Outcomes"
          title="What You Get"
          subtitle="Every engagement is designed to deliver these outcomes."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {WHAT_YOU_GET.map(({ label, description }, idx) => (
            <AnimateOnScroll key={label} delay={idx * 100}>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-accent-500/10 text-accent-400 flex items-center justify-center shrink-0">
                  <CheckCircle size={18} />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white">{label}</h4>
                  <p className="text-sm text-gray-400 mt-1">{description}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    <section className="section-padding bg-dark">
      <Container>
        <SectionHeading
          tag="Timeline"
          title="Typical Engagement Timeline"
        />
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-0">
            {ENGAGEMENT_TIMELINE.map(({ week, title, description }, idx) => (
              <AnimateOnScroll
                key={week}
                delay={idx * 150}
                className="flex-1 relative"
              >
                <div className="text-center md:px-4">
                  <Badge color="blue" size="sm">{week}</Badge>
                  <h4 className="mt-3 text-lg font-semibold text-white">{title}</h4>
                  <p className="mt-2 text-sm text-gray-400">{description}</p>
                </div>
                {idx < ENGAGEMENT_TIMELINE.length - 1 && (
                  <div className="hidden md:flex absolute top-4 right-0 translate-x-1/2 text-primary-300">
                    <ArrowRight size={20} />
                  </div>
                )}
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </Container>
    </section>

    <CTABlock
      title="Ready to get started?"
      subtitle="Book a free review and let us find the right path for your startup."
      variant="dark"
    />
  </>
);

export default HowWeHelp;
