'use client';

import { useState, useEffect } from 'react';

const MOBILE_BREAKPOINT = 768;

/**
 * A hook to determine if the current viewport is mobile-sized.
 * This hook is designed to be safe for server-side rendering (SSR) by
 * initially returning `false` on the server and then updating on the
 * client after hydration, preventing hydration mismatch errors.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // This code only runs on the client, after the component has mounted.
    const query = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;
    const media = window.matchMedia(query);

    const handleResize = () => {
      setIsMobile(media.matches);
    };

    // Set the initial state correctly on the client after the first render.
    handleResize();

    // Add event listener for window resize.
    media.addEventListener('change', handleResize);

    // Clean up event listener on component unmount.
    return () => media.removeEventListener('change', handleResize);
  }, []); // The empty dependency array ensures this effect runs only once on mount.

  return isMobile;
}
