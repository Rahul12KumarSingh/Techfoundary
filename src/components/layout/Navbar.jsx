import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { NAV_LINKS, SITE_NAME } from '@constants';
import { selectMobileMenuOpen, toggleMobileMenu, closeMobileMenu } from '@features/ui/uiSlice';
import { Container, Button } from '@components/ui';
import { cn } from '@utils';

const Navbar = () => {
  const dispatch = useDispatch();
  const mobileOpen = useSelector(selectMobileMenuOpen);
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  /* Close mobile menu on route change */
  useEffect(() => {
    dispatch(closeMobileMenu());
  }, [pathname, dispatch]);

  /* Sticky shadow on scroll */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClasses = ({ isActive }) =>
    cn(
      'text-sm font-medium transition-colors duration-200',
      isActive
        ? 'text-primary-400'
        : 'text-gray-400 hover:text-primary-400',
    );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-dark/90 backdrop-blur-md border-b border-white/[0.06] transition-shadow duration-300',
        scrolled && 'shadow-lg shadow-black/30',
      )}
    >
      <Container>
        <nav className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">TF</span>
            </div>
            <span className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors">
              {SITE_NAME}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map(({ label, path }) => (
              <NavLink key={path} to={path} className={linkClasses} end={path === '/'}>
                {label}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button to="/contact" size="sm">
              <CalendarCheck size={16} className="mr-1.5" />
              Schedule Meet
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-400 hover:text-primary-400 transition-colors"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300',
          mobileOpen ? 'max-h-[500px] border-t border-white/[0.06]' : 'max-h-0',
        )}
      >
        <Container className="py-4 flex flex-col gap-2">
          {NAV_LINKS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                cn(
                  'block px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-500/10 text-primary-400'
                    : 'text-gray-400 hover:bg-white/5',
                )
              }
              end={path === '/'}
            >
              {label}
            </NavLink>
          ))}
          {/* <div className="pt-2">
            <Button to="/contact" size="sm" className="w-full">
              <CalendarCheck size={16} className="mr-1.5" />
              Schedule Meet
            </Button>
          </div> */}
        </Container>
      </div>
    </header>
  );
};

export default Navbar;
