import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to the target element when a hash is present,
 * otherwise scrolls to the top on route change.
 */
const useScrollToTop = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            // Wait for the page to render, then scroll to the target element
            const timer = setTimeout(() => {
                const el = document.querySelector(hash);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
            return () => clearTimeout(timer);
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname, hash]);
};

export default useScrollToTop;
