import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CheckCircle, Send, Loader2 } from 'lucide-react';
import { Container, SectionHeading, Card, Button, AnimateOnScroll } from '@components/ui';
import HeroBackground from '@components/ui/HeroBackground';
import {
  selectContactForm,
  selectContactStatus,
  updateField,
  setSubmitting,
  setSuccess,
  resetForm,
} from '@features/contact/contactSlice';
import { FREE_REVIEW_ITEMS, STARTUP_STAGE_OPTIONS } from '@constants';

/* ================================================================
   PAGE 7 — CONTACT / FREE REVIEW
   2 frames: Free Review Details · Contact Form
   ================================================================ */

const Contact = () => {
  const dispatch = useDispatch();
  const form = useSelector(selectContactForm);
  const status = useSelector(selectContactStatus);

  const handleChange = useCallback(
    (e) => {
      dispatch(updateField({ field: e.target.name, value: e.target.value }));
    },
    [dispatch],
  );

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      dispatch(setSubmitting());

      // Simulate API call — replace with real endpoint
      setTimeout(() => {
        dispatch(setSuccess());
      }, 1500);
    },
    [dispatch],
  );

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-white/[0.08] bg-dark-surface text-gray-200 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all';

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-dark-surface to-dark py-16 md:py-24">
        <HeroBackground />
        <Container className="relative z-10 text-center">
          <h1>Book Your Free System Review</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            30 minutes. No strings attached. Just honest, actionable technical advice.
          </p>
        </Container>
      </section>

      <section className="section-padding bg-dark">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: What happens in 30 mins */}
            <AnimateOnScroll>
              <div>
                <SectionHeading
                  title="What Happens in 30 Minutes"
                  align="left"
                  className="mb-8"
                />
                <div className="space-y-4">
                  {FREE_REVIEW_ITEMS.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        className="text-accent-400 mt-0.5 shrink-0"
                      />
                      <p className="text-gray-400">{item}</p>
                    </div>
                  ))}
                </div>

                <Card hover={false} className="mt-8 bg-primary-500/10 border-primary-400/20">
                  <p className="text-sm text-primary-300 font-medium">
                    💡 We've done 50+ reviews for startups across AI, SaaS, IoT, and FinTech.
                    Most founders tell us it is the most useful 30 minutes they have had.
                  </p>
                </Card>
              </div>
            </AnimateOnScroll>

            {/* Right: Contact Form */}
            <AnimateOnScroll delay={150}>
              <Card hover={false} className="border-2 border-white/[0.08]">
                {status === 'success' ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto rounded-full bg-accent-500/10 text-accent-400 flex items-center justify-center mb-4">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      We will be in touch!
                    </h3>
                    <p className="text-gray-400 mb-6">
                      Thanks for reaching out. We will get back to you within 24 hours.
                    </p>
                    <Button
                      variant="ghost"
                      onClick={() => dispatch(resetForm())}
                    >
                      Submit Another Request
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="startupName" className="block text-sm font-medium text-gray-300 mb-1.5">
                        Startup Name *
                      </label>
                      <input
                        id="startupName"
                        name="startupName"
                        type="text"
                        required
                        value={form.startupName}
                        onChange={handleChange}
                        placeholder="Acme AI Inc."
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="stage" className="block text-sm font-medium text-gray-300 mb-1.5">
                        Startup Stage *
                      </label>
                      <select
                        id="stage"
                        name="stage"
                        required
                        value={form.stage}
                        onChange={handleChange}
                        className={inputClasses}
                      >
                        <option value="">Select your stage</option>
                        {STARTUP_STAGE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="problemDescription" className="block text-sm font-medium text-gray-300 mb-1.5">
                        Describe Your Problem *
                      </label>
                      <textarea
                        id="problemDescription"
                        name="problemDescription"
                        required
                        rows={4}
                        value={form.problemDescription}
                        onChange={handleChange}
                        placeholder="Tell us about your current tech setup, challenges, and what you are hoping to achieve..."
                        className={inputClasses}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Book Free Review
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </Card>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Contact;
