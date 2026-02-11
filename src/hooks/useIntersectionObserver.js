import { useEffect, useRef, useState } from 'react';

/**
 * Returns a ref and a boolean indicating whether the element is
 * visible in the viewport. Used for scroll-based animations.
 *
 * @param {{ threshold?: number, rootMargin?: string, triggerOnce?: boolean }} options
 */
const useIntersectionObserver = ({
    threshold = 0.15,
    rootMargin = '0px',
    triggerOnce = true,
} = {}) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (triggerOnce) observer.unobserve(element);
                } else if (!triggerOnce) {
                    setIsVisible(false);
                }
            },
            { threshold, rootMargin },
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [threshold, rootMargin, triggerOnce]);

    return { ref, isVisible };
};

export default useIntersectionObserver;
