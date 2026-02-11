import Navbar from './Navbar';
import Footer from './Footer';
import { useScrollToTop } from '@hooks';

/**
 * Root layout — wraps all pages with Navbar + Footer.
 * Single Responsibility: only handles page chrome.
 */
const PageLayout = ({ children }) => {
  useScrollToTop();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default PageLayout;
