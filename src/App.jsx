import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import PageLayout from '@components/layout/PageLayout';
import LoadingSpinner from '@components/ui/LoadingSpinner';


const Home = lazy(() => import('@pages/Home'));
const Services = lazy(() => import('@pages/Services'));
const OurWork = lazy(() => import('@pages/OurWork'));
const CaseStudies = lazy(() => import('@pages/CaseStudies'));
const CaseStudyDetail = lazy(() => import('@pages/CaseStudyDetail'));
const HowWeHelp = lazy(() => import('@pages/HowWeHelp'));
const About = lazy(() => import('@pages/About'));
const Contact = lazy(() => import('@pages/Contact'));

const App = () => (
  <PageLayout>
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<OurWork />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
        <Route path="/how-we-help" element={<HowWeHelp />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Suspense>
  </PageLayout>
);

export default App;
