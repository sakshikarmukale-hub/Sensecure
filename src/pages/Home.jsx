
import { useEffect, useState } from 'react';

import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Typography,
} from '@mui/material';

import {
  ArrowForward,
  CheckCircle,
  NorthEast,
} from '@mui/icons-material';

import { Link } from 'react-router-dom';

import { keyframes } from '@emotion/react';

import SectionHeading from '../components/SectionHeading.jsx';

import trafficIntersection from '../assets/traffic-intersection.webp';
import trafficSignalRoad from '../assets/traffic-signal-road.webp';
import commercialLedDisplay from '../assets/commercial-led-display.webp';
import boomBarrier from '../assets/boom-barrier.webp';
import publicAddressSpeakers from '../assets/public-address-speakers.webp';

// ==========================================
// Animations
// ==========================================

const heroZoom = keyframes`
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.09);
  }
`;

const heroSheen = keyframes`
  0%, 62% {
    transform: translateX(-110%);
  }
  82%, 100% {
    transform: translateX(110%);
  }
`;

const stripShimmer = keyframes`
  0%, 65% {
    transform: translateX(-110%);
  }
  90%, 100% {
    transform: translateX(110%);
  }
`;

// ==========================================
// Theme Values
// ==========================================

const colors = {
  navy: '#111a22',
  navyLight: '#202d36',
  amber: '#d28a12',
  amberDark: '#b97808',
  amberLight: '#f4bd4e',
  ink: '#202a32',
  muted: '#68727a',
  line: '#e8e2d7',
  soft: '#f5f2eb',
  white: '#fffefa',
  shadow: '0 20px 55px rgba(20,27,32,0.11)',
};

// ==========================================
// Hero Slides
// ==========================================

const slides = [
  {
    image: trafficIntersection,
    title: (
      <>
        Advanced Traffic
        <br />
        <span>Infrastructure Solutions</span>
      </>
    ),
    alt: 'Advanced traffic infrastructure solutions',
  },
];

// ==========================================
// Product Data
// ==========================================

const products = [
  {
    category: 'Traffic management',
    title: 'Traffic Signal Systems',
    text: 'Advanced LED traffic signal lights with smart controllers and wireless connectivity for efficient traffic management.',
    image: trafficSignalRoad,
    target: '#traffic-signals',
  },
  {
    category: 'Access control',
    title: 'Boom Barriers',
    text: 'Automatic boom barriers with magnetic locks, remote control and access-control integration.',
    image: boomBarrier,
    target: '#boom-barriers',
  },
  {
    category: 'Digital display',
    title: 'Commercial Displays',
    text: 'High-brightness LED displays and variable message signs for traffic information and advertising.',
    image: commercialLedDisplay,
    target: '#displays',
  },
];

// ==========================================
// Hero Component
// ==========================================

function Hero() {
  const slide = slides[0];

  return (
    <Box
      component="section"
      aria-label="Sensecure featured solutions"
      sx={{
        minHeight: '620px',
        position: 'relative',
        isolation: 'isolate',
        display: 'flex',
        alignItems: 'center',
        color: '#fff',
        backgroundColor: '#101820',
        overflow: 'hidden',

        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background:
            'linear-gradient(90deg, rgba(10,17,23,0.96) 0%, rgba(15,25,33,0.86) 49%, rgba(15,25,33,0.35) 100%)',
        },

        // Gold light sweep
        '&::after': {
          content: '""',
          position: 'absolute',
          zIndex: 1,
          inset: 0,
          pointerEvents: 'none',
          background:
            'linear-gradient(115deg, transparent 35%, rgba(242,174,48,0.1) 60%, transparent 78%)',
          transform: 'translateX(-100%)',
          animation: `${heroSheen} 9s ease-in-out 1.2s infinite`,
        },

        '@media (max-width: 991px)': {
          minHeight: '590px',
        },

        '@media (max-width: 767px)': {
          minHeight: '650px',
          '&::after': {
            display: 'none',
          },
        },

        '@media (prefers-reduced-motion: reduce)': {
          '&::after': {
            animation: 'none',
          },
        },
      }}
    >
      {/* Hero Background Images */}
      {slides.map((slide, index) => (
        <Box
          key={slide.image}
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            backgroundImage: `url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 1,
            transition: 'opacity 1s ease',
            animation: `${heroZoom} 13s ease-in-out infinite alternate`,
            filter: 'saturate(0.92)',
            willChange: 'transform',

            '@media (prefers-reduced-motion: reduce)': {
              animation: 'none',
            },
          }}
        />
      ))}

      {/* Hero Content */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1180px !important',
          pt: { xs: '78px', md: '90px' },
          pb: { xs: '85px', md: '90px' },
          px: { xs: 2.5, sm: 3 },
        }}
      >
        {/* Eyebrow */}
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            color: '#f3c35d',
            fontSize: '10px',
            fontWeight: 800,
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            animation: 'fadeSlideUp 0.8s ease both',

            '&::before': {
              content: '""',
              width: '26px',
              height: '2px',
              backgroundColor: '#e4aa35',
              flexShrink: 0,
            },
          }}
        >
          Sensecure Integrated Solutions Pvt. Ltd.
        </Box>

        {/* Main Heading */}
        <Typography
          component="h1"
          sx={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: 'clamp(42px, 5.7vw, 72px)',
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-3px',
            color: '#fff',
            maxWidth: '780px',
            my: '22px',
            animation: 'fadeSlideUp 0.95s 0.12s ease both',

            '& span': {
              color: '#f4b942',
            },

            '@media (max-width: 767px)': {
              letterSpacing: '-2px',
            },

            '@media (max-width: 575px)': {
              fontSize: '40px',
            },
          }}
        >
          {slide.title}
        </Typography>

        {/* Description */}
        <Typography
          component="p"
          sx={{
            fontSize: '16px',
            lineHeight: 1.85,
            color: '#d2d6d8',
            maxWidth: '620px',
            mb: 0,
            animation: 'fadeSlideUp 0.95s 0.24s ease both',

            '@media (max-width: 575px)': {
              fontSize: '14px',
            },
          }}
        >
          Premier manufacturer and supplier of Traffic signal systems,
          PA System, Boom barriers, and commercial displays for
          government projects across India.
        </Typography>

        {/* Hero Buttons */}
        <Box
          sx={{
            display: 'flex',
            gap: { xs: '9px', sm: '13px' },
            flexWrap: 'wrap',
            mt: '30px',
            animation: 'fadeSlideUp 0.9s 0.36s ease both',

            '& .MuiButton-root': {
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.3px',
              borderRadius: '6px',
              px: '21px',
              py: '13px',
              transition: 'transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease',

              '@media (max-width: 575px)': {
                px: '13px',
                py: '11px',
                fontSize: '11px',
              },
            },
          }}
        >
          <Button
            component={Link}
            to="/products"
            variant="contained"
            endIcon={<NorthEast />}
            sx={{
              backgroundColor: '#d28a12',
              color: '#151b20',
              '&:hover': {
                backgroundColor: '#b97808',
                color: '#fff',
                transform: 'translateY(-5px)',
                boxShadow: '0 12px 25px rgba(210,138,18,0.2)',
              },
            }}
          >
            View Products
          </Button>

          <Button
            component={Link}
            to="/contact"
            variant="outlined"
            sx={{
              border: '1px solid rgba(255,255,255,0.55)',
              color: '#fff',
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: '#f3b63e',
                color: '#111a22',
                borderColor: '#f3b63e',
                transform: 'translateY(-5px)',
              },
            }}
          >
            Discuss Your Project
          </Button>
        </Box>

        {/* Hero Statistics */}
        <Box
          sx={{
            display: 'flex',
            gap: { xs: '20px', sm: '38px' },
            mt: { xs: '38px', md: '56px' },
            flexWrap: 'wrap',
            animation: 'fadeSlideUp 0.9s 0.48s ease both',
          }}
        >
          {[
            ['20+', 'Years Experience'],
            ['ISO', 'Certified'],
            ['100+', 'Projects Completed'],
          ].map(([number, label]) => (
            <Box
              key={label}
              sx={{
                transition: 'transform 0.35s ease',
                '&:hover': {
                  transform: 'translateY(-5px)',
                },
              }}
            >
              <Typography
                component="strong"
                sx={{
                  display: 'block',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '25px',
                  fontWeight: 800,
                  color: '#f4bd4e',
                  textShadow: '0 0 22px rgba(244,189,78,0.18)',
                  '@media (max-width: 767px)': {
                    fontSize: '22px',
                  },
                }}
              >
                {number}
              </Typography>

              <Typography
                component="span"
                sx={{
                  fontSize: '11px',
                  color: '#d2d6d8',
                }}
              >
                {label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Accessible Slide Description */}
      <Box
        component="span"
        aria-live="polite"
        sx={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          p: 0,
          m: '-1px',
          overflow: 'hidden',
          clip: 'rect(0,0,0,0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        {slide.alt}
      </Box>
    </Box>
  );
}

// ==========================================
// Counter Component
// ==========================================

function Counter({ value, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) {
      setCount(value);
      return undefined;
    }

    const startTime = performance.now();
    let animationId;

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const currentValue = Math.floor(progress * value);

      setCount(currentValue);

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [value, duration]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

// ==========================================
// Home Page
// ==========================================

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Products */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          py: '95px',
          backgroundColor: '#fbfaf6',

          '@media (max-width: 767px)': {
            py: '70px',
          },
        }}
      >
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Our product range"
            title="Comprehensive Traffic"
            highlight="Infrastructure"
            description="Designed and manufactured to meet Indian government standards and international quality requirements."
          />

          {/* Product Cards */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '22px',

              '@media (max-width: 991px)': {
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              },

              '@media (max-width: 767px)': {
                gridTemplateColumns: '1fr',
              },
            }}
          >
            {products.map((product) => (
              <Card
                key={product.title}
                className="info-card"
                sx={{
                  position: 'relative',
                  isolation: 'isolate',
                  height: '100%',
                  backgroundColor: '#fffefa',
                  border: `1px solid ${colors.line}`,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(20,27,32,0.025)',
                  transition: 'transform 0.45s ease, box-shadow 0.45s ease, border-color 0.35s ease',

                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    borderRadius: 'inherit',
                    opacity: 0,
                    pointerEvents: 'none',
                    background:
                      'radial-gradient(360px circle at var(--pointer-x,50%) var(--pointer-y,50%), rgba(242,184,67,0.16), transparent 58%)',
                    transition: 'opacity 0.35s ease',
                  },

                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 22px 55px rgba(20,27,32,0.13)',
                    borderColor: 'rgba(210,138,18,0.35)',
                  },

                  '&:hover::before': {
                    opacity: 1,
                  },

                  '&:hover .product-image': {
                    transform: 'scale(1.045)',
                    filter: 'saturate(1.08)',
                  },

                  '&:hover .product-tag': {
                    transform: 'translateY(-2px)',
                    backgroundColor: '#f8e6bd',
                    color: '#865607',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={product.image}
                  alt={product.title}
                  className="product-image"
                  sx={{
                    width: '100%',
                    height: '215px',
                    objectFit: 'cover',
                    transition: 'transform 0.9s ease, filter 0.7s ease',
                  }}
                />

                <CardContent
                  sx={{
                    p: '24px',
                    '&:last-child': {
                      pb: '24px',
                    },
                  }}
                >
                  {/* Category Tag */}
                  <Box
                    component="span"
                    className="product-tag"
                    sx={{
                      display: 'inline-block',
                      borderRadius: '30px',
                      px: '10px',
                      py: '6px',
                      backgroundColor: '#fbf0d8',
                      color: '#996309',
                      fontSize: '9px',
                      fontWeight: 800,
                      letterSpacing: '0.8px',
                      textTransform: 'uppercase',
                      mb: '12px',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {product.category}
                  </Box>

                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: 'Manrope, sans-serif',
                      fontSize: '18px',
                      fontWeight: 800,
                      color: colors.ink,
                      m: 0,
                      mb: '10px',
                    }}
                  >
                    {product.title}
                  </Typography>

                  <Typography
                    component="p"
                    sx={{
                      fontSize: '12px',
                      lineHeight: 1.8,
                      color: colors.muted,
                      mb: '15px',
                    }}
                  >
                    {product.text}
                  </Typography>

                  <Box
                    component={Link}
                    to={`/products${product.target}`}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '12px',
                      fontWeight: 800,
                      color: '#a96e08',
                      textDecoration: 'none',
                      transition: 'gap 0.3s ease',

                      '&:hover': {
                        gap: '11px',
                      },
                    }}
                  >
                    Learn more
                    <ArrowForward sx={{ fontSize: 'inherit' }} />
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>

          {/* Explore All Products */}
          <Box
            sx={{
              textAlign: 'center',
              mt: '48px',

              '& .MuiButton-root': {
                fontSize: '12px',
                fontWeight: 800,
              },
            }}
          >
            <Button
              component={Link}
              to="/products"
              variant="contained"
              endIcon={<NorthEast />}
              sx={{
                backgroundColor: '#d28a12',
                color: '#151b20',
                borderRadius: '6px',
                px: 2.75,
                py: 1.4,
                textTransform: 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: '#b97808',
                  color: '#fff',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 25px rgba(210,138,18,0.2)',
                },
              }}
            >
              Explore All Products
            </Button>
          </Box>
        </Container>
      </Box>

      {/* About Sensecure */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          py: '95px',
          backgroundColor: colors.soft,

          '@media (max-width: 767px)': {
            py: '70px',
          },
        }}
      >
        <Container maxWidth="lg">
          <Box
            className="feature-layout"
            sx={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
              alignItems: 'center',
              gap: '60px',

              '@media (max-width: 991px)': {
                gridTemplateColumns: '1fr',
                gap: '34px',
              },
            }}
          >
            {/* Feature Image */}
            <Box
              className="feature-visual"
              sx={{
                position: 'relative',
                minWidth: 0,
                maxWidth: {
                  xs: '100%',
                  md: '720px',
                },
              }}
            >
              <Box
                component="img"
                className="feature-image"
                src={trafficIntersection}
                alt="Traffic infrastructure installation"
                sx={{
                  display: 'block',
                  width: '100%',
                  height: '430px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  boxShadow: '0 22px 55px rgba(20,27,32,0.13)',

                  '@media (max-width: 767px)': {
                    height: '300px',
                  },
                }}
              />

              {/* Floating Note */}
              <Box
                className="floating-note"
                sx={{
                  position: 'absolute',
                  bottom: '25px',
                  right: '-12px',
                  backgroundColor: '#fff',
                  padding: '18px 22px',
                  border: '1px solid #eee6d8',
                  borderRadius: '12px',
                  boxShadow: colors.shadow,
                  fontWeight: 800,

                  '@media (max-width: 767px)': {
                    right: '10px',
                  },
                }}
              >
                <Typography
                  component="strong"
                  sx={{
                    display: 'block',
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '25px',
                    fontWeight: 800,
                    color: '#bd7b0d',
                  }}
                >
                  24/7
                </Typography>

                Support
              </Box>
            </Box>

            {/* Feature Content */}
            <Box
              className="feature-copy"
              sx={{
                maxWidth: {
                  xs: '100%',
                  md: '760px',
                },
              }}
            >
              <Typography
                component="div"
                sx={{
                  fontSize: '10px',
                  letterSpacing: '2.5px',
                  fontWeight: 800,
                  color: '#b97808',
                  textTransform: 'uppercase',
                }}
              >
                About Sensecure
              </Typography>

              <Typography
                component="h2"
                sx={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '39px',
                  lineHeight: 1.15,
                  fontWeight: 800,
                  letterSpacing: '-1.5px',
                  color: colors.ink,
                  my: '15px',
                  mb: '20px',

                  '& span': {
                    color: '#b97808',
                  },

                  '@media (max-width: 767px)': {
                    fontSize: '31px',
                  },
                }}
              >
                Pioneering Traffic Infrastructure Since{' '}
                <Box component="span">
                  2001
                </Box>
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: colors.muted,
                  lineHeight: 1.9,
                  fontSize: '14px',
                  mb: 0,
                }}
              >
                Sensecure Integrated Solutions Pvt. Ltd. has been at
                the forefront of traffic infrastructure development
                in India for over 20 years. We specialize in
                designing, manufacturing, and supplying high-quality
                traffic management systems for government projects
                across the nation.
              </Typography>

              {/* Check List */}
              <Box
                component="ul"
                sx={{
                  listStyle: 'none',
                  padding: 0,
                  my: '22px',

                  '& li': {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                    my: '11px',
                    fontSize: '13px',
                    color: '#405667',
                  },

                  '& svg': {
                    color: '#d99b25',
                    flex: '0 0 auto',
                  },
                }}
              >
                {[
                  'Traffic signal manufacturing',
                  'Boom barrier systems',
                  'LED display solutions',
                  'Project installation, maintenance and technical support',
                ].map((item) => (
                  <Box component="li" key={item}>
                    <CheckCircle fontSize="small" />
                    {item}
                  </Box>
                ))}
              </Box>

              <Button
                component={Link}
                to="/about"
                variant="contained"
                endIcon={<NorthEast />}
                sx={{
                  mt: '12px',
                  backgroundColor: '#d28a12',
                  color: '#151b20',
                  fontSize: '12px',
                  fontWeight: 800,
                  textTransform: 'none',
                  borderRadius: '6px',
                  px: 2.75,
                  py: 1.4,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#b97808',
                    color: '#fff',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 25px rgba(210,138,18,0.2)',
                  },
                }}
              >
                Discover Our Company
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Statistics */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(110deg, #111a22, #202d36)',
          color: '#fff',
          py: '48px',

          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(110deg, transparent 20%, rgba(244,185,66,0.08) 50%, transparent 80%)',
            transform: 'translateX(-110%)',
            animation: `${stripShimmer} 12s ease-in-out infinite`,
          },

          '@media (max-width: 767px)': {
            '&::before': {
              animationDuration: '18s',
            },
          },

          '@media (prefers-reduced-motion: reduce)': {
            '&::before': {
              animation: 'none',
            },
          },
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '16px',

            '@media (max-width: 767px)': {
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '12px',
            },
          }}
        >
          {[
            [3, '', 'Manufacturing Units'],
            [60, '+', 'Expert Team'],
            [6, '+', 'Certifications'],
            [28, '', 'States Covered'],
          ].map(([value, suffix, label], index) => (
            <Box
              className="stat-box"
              key={label}
              sx={{
                position: 'relative',
                textAlign: 'center',
                borderRight:
                  index !== 3
                    ? '1px solid rgba(255,255,255,0.16)'
                    : 0,
                py: 1.5,
                transition: 'transform 0.4s ease',

                '&:hover': {
                  transform: 'translateY(-5px)',
                },

                '&:hover strong': {
                  textShadow: '0 0 22px rgba(244,189,78,0.35)',
                  transform: 'scale(1.05)',
                },

                '@media (max-width: 767px)': {
                  borderRight: 'none',
                  my: '13px',
                },
              }}
            >
              <Typography
                component="strong"
                sx={{
                  display: 'block',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '37px',
                  fontWeight: 800,
                  color: '#f4bd4e',
                  transition: 'text-shadow 0.3s ease, transform 0.3s ease',
                }}
              >
                <Counter value={value} suffix={suffix} />
              </Typography>

              <Typography
                component="span"
                sx={{
                  fontSize: '10px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: '#d2d6d8',
                }}
              >
                {label}
              </Typography>
            </Box>
          ))}
        </Container>
      </Box>

      {/* Track Record */}
      <Box
        component="section"
        sx={{
          py: '95px',
          backgroundColor: '#fbfaf6',

          '@media (max-width: 767px)': {
            py: '70px',
          },
        }}
      >
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Our track record"
            title="Trusted for"
            highlight="mission-critical projects"
            description="Delivering security and traffic infrastructure for government organizations across India."
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns:
                'minmax(0, 1.35fr) minmax(280px, 0.85fr)',
              alignItems: 'center',
              gap: '50px',

              '@media (max-width: 991px)': {
                gridTemplateColumns: '1fr',
                gap: '34px',
              },
            }}
          >
            {/* Track Record Image */}
            <Box
              component="img"
              src={publicAddressSpeakers}
              alt="Public address system"
              sx={{
                display: 'block',
                width: '100%',
                height: '350px',
                objectFit: 'cover',
                borderRadius: '16px',
                boxShadow: colors.shadow,

                '@media (max-width: 767px)': {
                  height: '270px',
                },
              }}
            />

            {/* Track Record Content */}
            <Box>
              <Typography
                component="div"
                sx={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: 'clamp(40px, 5vw, 58px)',
                  lineHeight: 1,
                  fontWeight: 800,
                  color: '#b97808',
                }}
              >
                100+
              </Typography>

              <Typography
                component="h3"
                sx={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '22px',
                  fontWeight: 800,
                  color: colors.ink,
                  my: '12px',
                }}
              >
                Projects Completed
              </Typography>

              <Typography
                component="p"
                sx={{
                  fontSize: '13px',
                  lineHeight: 1.8,
                  color: colors.muted,
                  maxWidth: '470px',
                  mb: 2,
                }}
              >
                Our portfolio includes projects for MP Police,
                CPWD Home Ministry, AIIMS, Smart City organizations,
                traffic police and municipal corporations.
              </Typography>

              <Button
                component={Link}
                to="/projects"
                variant="contained"
                endIcon={<NorthEast />}
                sx={{
                  mt: '7px',
                  backgroundColor: '#d28a12',
                  color: '#151b20',
                  fontSize: '12px',
                  fontWeight: 800,
                  textTransform: 'none',
                  borderRadius: '6px',
                  px: 2.75,
                  py: 1.4,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#b97808',
                    color: '#fff',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 25px rgba(210,138,18,0.2)',
                  },
                }}
              >
                View Projects
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Contact CTA */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          isolation: 'isolate',
          overflow: 'hidden',
          background: 'linear-gradient(115deg, #111a22, #293943)',
          color: '#fff',
          py: '65px',

          '&::before': {
            content: '""',
            position: 'absolute',
            inset: '-40%',
            zIndex: -1,
            background:
              'radial-gradient(circle at 72% 45%, rgba(242,184,67,0.2), transparent 27%)',
            animation: 'ctaGlow 8s ease-in-out infinite alternate',
            pointerEvents: 'none',
          },

          '&::after': {
            content: '""',
            position: 'absolute',
            zIndex: -1,
            width: '370px',
            height: '370px',
            border: '1px solid rgba(243,195,93,0.21)',
            borderRadius: '50%',
            right: '5%',
            top: '-220px',
            boxShadow:
              '0 0 0 45px rgba(243,195,93,0.04), 0 0 0 90px rgba(243,195,93,0.03)',
            pointerEvents: 'none',
          },

          '@media (max-width: 767px)': {
            py: '55px',
          },

          '@media (prefers-reduced-motion: reduce)': {
            '&::before, &::after': {
              animation: 'none',
            },
          },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',

              '@media (max-width: 767px)': {
                alignItems: 'flex-start',
                flexDirection: 'column',
              },
            }}
          >
            <Box>
              <Typography
                component="h2"
                sx={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: 'clamp(28px, 4vw, 42px)',
                  fontWeight: 800,
                  letterSpacing: '-1px',
                  color: '#fff',
                  m: 0,
                  mb: '10px',
                }}
              >
                Ready to start your project?
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: '#d5d8d9',
                  fontSize: '13px',
                  mb: 0,
                }}
              >
                Talk to our team about traffic infrastructure,
                displays and integrated systems.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/contact"
              variant="contained"
              endIcon={<NorthEast />}
              sx={{
                position: 'relative',
                backgroundColor: '#fffefa',
                color: '#17212a',
                fontSize: '12px',
                fontWeight: 800,
                textTransform: 'none',
                borderRadius: '6px',
                px: 2.75,
                py: 1.5,
                whiteSpace: 'nowrap',
                boxShadow: '0 10px 28px rgba(0,0,0,0.12)',
                transition: 'all 0.3s ease',

                '&:hover': {
                  backgroundColor: '#f3bd4e',
                  color: '#111a22',
                  transform: 'translateY(-3px)',
                },
              }}
            >
              Discuss Your Project
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}
