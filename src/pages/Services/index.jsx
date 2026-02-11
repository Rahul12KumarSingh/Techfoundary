import { CheckCircle } from 'lucide-react';
import { HeroSection, CTABlock } from '@components/shared';
import { Container, SectionHeading, Card, Badge, AnimateOnScroll } from '@components/ui';
import { SERVICE_DETAILS, ENGAGEMENT_MODELS } from '@constants';

/* ================================================================
   PAGE 2 — SERVICES
   6 frames: Hero · AI & GenAI · Architecture Review ·
             Cloud · IoT · Engagement Models
   ================================================================ */

/** Renders a bullet list inside a service detail section */
const BulletList = ({ items, label }) => (
  <div className="mt-4">
    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</span>
    <ul className="mt-2 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-gray-400">
          <CheckCircle size={16} className="text-accent-400 mt-0.5 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const ServiceDetailCard = ({ service, index }) => {
  const { id, icon: Icon, title, tagline, includes, deliverables, bestFor, output, color } = service;
  const isEven = index % 2 === 0;

  return (
    <section id={id} className={isEven ? 'bg-dark' : 'bg-dark-surface'}>
      <Container className="section-padding">
        <AnimateOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Icon + title side */}
            <div>
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  color === 'primary'
                    ? 'bg-primary-500/10 text-primary-400'
                    : 'bg-accent-500/10 text-accent-400'
                }`}
              >
                <Icon size={28} />
              </div>
              <h2 className="mb-3">{title}</h2>
              <p className="text-lg text-gray-400">{tagline}</p>
            </div>

            {/* Details side */}
            <Card hover={false} className="bg-dark-surface border-white/[0.06] shadow-none">
              {includes && <BulletList items={includes} label="Includes" />}
              {deliverables && <BulletList items={deliverables} label="Deliverables" />}
              {bestFor && <BulletList items={bestFor} label="Best For" />}
              {output && <BulletList items={output} label="Output" />}
            </Card>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
};

const Services = () => (
  <>
    {/* Hero */}
    <HeroSection
      title="Services Designed for Startup Teams"
      subtitle="Focused, practical help — not generic consulting. Every engagement starts with your real problem."
      background="dots"
    />

    {/* Service Detail Sections */}
    {SERVICE_DETAILS.map((service, idx) => (
      <ServiceDetailCard key={service.id} service={service} index={idx} />
    ))}

    {/* Engagement Models */}
    <section className="section-padding bg-dark">
      <Container>
        <SectionHeading
          tag="Work With Us"
          title="Engagement Models"
          subtitle="Choose the format that fits your stage and budget."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {ENGAGEMENT_MODELS.map(({ id, icon: Icon, title, description, best }, idx) => (
            <AnimateOnScroll key={id} delay={idx * 120}>
              <Card className="h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 text-primary-400 flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-400 flex-1">{description}</p>
                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <Badge color="green" size="sm">Best for</Badge>
                  <p className="mt-2 text-sm text-gray-400">{best}</p>
                </div>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>

    <CTABlock
      title="Ready to fix your system?"
      subtitle="Let us start with a free 30-minute review."
      variant="dark"
    />
  </>
);

export default Services;
