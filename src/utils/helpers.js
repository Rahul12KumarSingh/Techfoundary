/**
 * Utility: merge Tailwind class names conditionally.
 * Lightweight alternative to clsx/classnames.
 */
export function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}

/**
 * Utility: slugify a string for URL usage.
 */
export function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

/**
 * Utility: truncate text to a given length.
 */
export function truncate(text, maxLength = 120) {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trimEnd()}…`;
}
