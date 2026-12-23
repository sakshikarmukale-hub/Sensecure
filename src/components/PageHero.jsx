
import { Box, Container, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { keyframes } from '@emotion/react';

// Entrance animation
const fadeSlideUp = keyframes`
  from {
    opacity: 0;
    transform: translate3d(0, 24px, 0);
    filter: blur(5px);
  }
  to {
    opacity: 1;
    transform: none;
    filter: blur(0);
  }
`;

// Background circle animation
const orbitFloat = keyframes`
  from {
    transform: translate3d(0, 0, 0) rotate(-4deg);
  }
  to {
    transform: translate3d(-18px, 16px, 0) rotate(5deg);
  }
`;

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  nowrapHighlight = false,
  secondLine,
  breadcrumb,
}) {
  // Get current URL
  const location = useLocation();

  // Automatically identify the current page
  const currentPage =
    location.pathname === '/'
      ? 'Home'
      : location.pathname
          .split('/')
          .filter(Boolean)
          .pop()
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (char) => char.toUpperCase());

  // Dynamic breadcrumb
  const pageName = breadcrumb || currentPage;

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        background: 'linear-gradient(120deg, #f6f2e9 0%, #eee9da 100%)',
        py: { xs: 7, sm: 9, md: 11 },
        px: 0,

        // Gold dotted background
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            'radial-gradient(rgba(188,128,24,0.18) 0.8px, transparent 0.8px)',
          backgroundSize: '18px 18px',
          opacity: 0.55,
          maskImage: 'linear-gradient(90deg, black, transparent 75%)',
          zIndex: -1,
        },

        // Animated circular decoration
        '&::after': {
          content: '""',
          position: 'absolute',
          width: { xs: 220, md: 460 },
          height: { xs: 220, md: 460 },
          border: '1px solid rgba(210,138,18,0.18)',
          borderRadius: '50%',
          right: { xs: -100, md: -140 },
          top: { xs: -120, md: -220 },
          boxShadow:
            '0 0 0 45px rgba(210,138,18,0.035), 0 0 0 90px rgba(210,138,18,0.025)',
          pointerEvents: 'none',
          animation: `${orbitFloat} 18s ease-in-out infinite alternate`,
          zIndex: -1,
        },

        // Reduced motion accessibility
        '@media (prefers-reduced-motion: reduce)': {
          '&::after': {
            animation: 'none',
          },
          '& *': {
            animation: 'none',
          },
        },
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 1,
          boxSizing: 'border-box',
          pl: {
            xs: 5,
            sm: 5,
            md: 6,
            lg: 8,
          },
        }}
      >
        {/* Eyebrow */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.75,
            mb: { xs: 2.5, md: 3 },
            animation: `${fadeSlideUp} 0.8s ease both`,
          }}
        >
          <Box
            sx={{
              width: '38px',
              height: '3px',
              flexShrink: 0,
              backgroundColor: '#d6a52e',
            }}
          />

          <Typography
            component="span"
            sx={{
              color: '#a87513',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '3px',
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </Typography>
        </Box>

        {/* Main Heading */}
        <Typography
          component="h1"
          sx={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 800,
            fontSize: {
              xs: '34px',
              sm: '46px',
              md: '60px',
              lg: 'clamp(54px, 5vw, 88px)',
            },
            lineHeight: 1.15,
            letterSpacing: {
              xs: '-1.5px',
              md: '-3px',
            },
            color: '#20272d',
            width: '100%',
            mb: 2.5,
            overflowWrap: 'normal',
            animation: `${fadeSlideUp} 0.95s 0.12s ease both`,
          }}
        >
          {title}{' '}

          {/* Highlighted Heading */}
          {highlight && (
            <Box
              component="span"
              sx={{
                display: 'inline',
                color: '#b87908',
                whiteSpace: nowrapHighlight ? 'nowrap' : 'normal',
              }}
            >
              {highlight}
            </Box>
          )}

          {/* Optional Second Line */}
          {secondLine && (
            <Box
              component="span"
              sx={{
                display: 'block',
                color: '#20272d',
                font: 'inherit',
              }}
            >
              {secondLine}
            </Box>
          )}
        </Typography>

        {/* Description */}
        {description && (
          <Typography
            component="p"
            sx={{
              maxWidth: '750px',
              fontSize: { xs: '13px', md: '15px' },
              lineHeight: 1.9,
              color: '#687987',
              mb: 0,
              animation: `${fadeSlideUp} 0.95s 0.24s ease both`,
            }}
          >
            {description}
          </Typography>
        )}

        {/* Dynamic Breadcrumb */}
        <Box
          component="nav"
          aria-label="Breadcrumb"
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1.5,
            mt: 3,
            fontSize: '13px',
            animation: `${fadeSlideUp} 0.8s 0.35s ease both`,
          }}
        >
          <Typography
            component={Link}
            to="/"
            sx={{
              color: '#b87908',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 700,
              transition: 'color 0.25s ease',

              '&:hover': {
                color: '#865607',
                textDecoration: 'underline',
              },
            }}
          >
            Home
          </Typography>

          {pageName !== 'Home' && (
            <>
              <Typography
                component="span"
                sx={{
                  color: '#999',
                  fontSize: '13px',
                }}
              >
                /
              </Typography>

              <Typography
                component="span"
                aria-current="page"
                sx={{
                  color: '#687987',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                {pageName}
              </Typography>
            </>
          )}
        </Box>
      </Container>
    </Box>
  );
}
