import { useEffect, useRef, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

/**
 * Shared scroll-reveal wrapper.
 * Animates children from bottom to top once when they enter the viewport.
 * delay – extra seconds of CSS transition-delay (default 0).
 */
export function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -45px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(50px)',
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(.22,.68,0,1) ${delay}s`,
        '@media (prefers-reduced-motion: reduce)': { opacity: 1, transform: 'none', transition: 'none' },
      }}
    >
      {children}
    </Box>
  );
}

export function ScrollEffects() {
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrame;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 450);
    };

    const handleScroll = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        update();
        animationFrame = null;
      });
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', update);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'fixed', zIndex: 1200, top: 0, left: 0,
          width: '100%', height: '3px', pointerEvents: 'none', backgroundColor: 'transparent',
        }}
      >
        <Box
          sx={{
            width: `${progress}%`, height: '100%',
            background: 'linear-gradient(90deg, #b97808, #f3bd4e, #ffe1a0)',
            boxShadow: '0 0 12px rgba(243,189,78,0.45)',
            transition: 'width 0.1s linear',
          }}
        />
      </Box>

      {/* Back to Top Button */}
      <IconButton
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        sx={{
          position: 'fixed', right: '22px', bottom: '22px', zIndex: 500,
          width: '42px', height: '42px', borderRadius: '50%',
          backgroundColor: '#d28a12', color: '#111a22',
          boxShadow: '0 8px 20px rgba(210,138,18,0.3)',
          opacity: showTop ? 1 : 0,
          visibility: showTop ? 'visible' : 'hidden',
          transform: showTop ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease, background 0.3s ease',
          '&:hover': { backgroundColor: '#111a22', color: '#f3bd4e', transform: 'translateY(-5px)' },
          '&:active': { transform: 'translateY(-2px)' },
        }}
      >
        <KeyboardArrowUp />
      </IconButton>
    </>
  );
}
