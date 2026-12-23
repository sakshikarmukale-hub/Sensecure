
import { useMemo, useState } from 'react';

import {
  Box,
  Button,
  Container,
  Typography,
} from '@mui/material';

import { NorthEast } from '@mui/icons-material';
import { Link } from 'react-router-dom';

import { keyframes } from '@emotion/react';

import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

import trafficIntersection from '../assets/traffic-intersection.webp';
import trafficSignalRoad from '../assets/traffic-signal-road.webp';
import commercialLedDisplay from '../assets/commercial-led-display.webp';
import boomBarrier from '../assets/boom-barrier.webp';
import publicAddressSpeakers from '../assets/public-address-speakers.webp';

// ==========================================
// Animations
// ==========================================

const ctaGlow = keyframes`
  from {
    transform: translateX(-3%) translateY(-2%);
  }
  to {
    transform: translateX(3%) translateY(2%);
  }
`;

const orbitFloat = keyframes`
  from {
    transform: translateY(0) rotate(0deg);
  }
  to {
    transform: translateY(24px) rotate(8deg);
  }
`;

// ==========================================
// Theme
// ==========================================

const colors = {
  navy: '#111a22',
  navyLight: '#293943',
  amber: '#d28a12',
  amberDark: '#b97808',
  ink: '#202a32',
  muted: '#68727a',
  line: '#e8e2d7',
  surface: '#fffefa',
  shadow: '0 20px 55px rgba(20,27,32,0.11)',
};

// ==========================================
// Project Data
// ==========================================

const projects = [
  ['IT', 'MP Police', 2025],
  ['CAMC', 'CPWD Home Ministry', 2025],
  ['Surveillance', 'AIIMS', 2025],
  ['AMC', 'MP Police 11 City Project', 2025],
  ['AMC', 'Jabalpur Smart City', 2025],
  ['PA System', 'Gwalior Smart City', 2025],
  ['CAMC', 'MP Police, Bhopal', 2025],
  ['CAMC', 'CPWD Home Ministry', 2025],
  ['Traffic Signal+VMD', 'Jabalpur Smart City', 2025],
  ['Surveillance', 'Ayodhya Nagar Nigam', 2024],
  ['Surveillance+ITMS', "ANPR Project MP's 3 City", 2024],
  ['Traffic Signal+VMD', 'Morena Nagar Nigam', 2024],
  ['Bodyworn', 'AIIMS', 2024],
  ['Surveillance', 'IIT Delhi', 2024],
  ['Display', 'MP Radio Police Bhopal', 2023],
  ['Passive', 'Surveillance MP Police Bhopal', 2023],
  ['Display', 'MP Traffic Police (53 VMD)', 2023],
  ['Surveillance', 'Shahajahanpur Nagar Nigam', 2023],
  ['Surveillance', 'State Hanger Bhopal', 2020],
].map(([category, name, year], index) => ({
  id: `${year}-${index}`,
  category,
  name,
  year,
}));

// ==========================================
// Filters
// ==========================================

const filters = [
  'All',
  'Surveillance',
  'Display',
  'Passive',
  'Surveillance+ITMS',
  'Traffic Signal+VMD',
  'Bodyworn',
  'IT',
  'CAMC',
  'AMC',
  'PA System',
];

// ==========================================
// Project Images
// ==========================================

const projectImages = {
  IT: trafficIntersection,
  Surveillance: trafficIntersection,
  Display: commercialLedDisplay,
  Passive: boomBarrier,
  'Surveillance+ITMS': trafficSignalRoad,
  'Traffic Signal+VMD': trafficSignalRoad,
  Bodyworn: publicAddressSpeakers,
  CAMC: trafficIntersection,
  AMC: boomBarrier,
  'PA System': publicAddressSpeakers,
};

// ==========================================
// Statistics Data
// ==========================================

const statistics = [
  ['100+', 'Projects Completed'],
  ['28', 'City Covered'],
  ['20+', 'Years Experience'],
  ['30+', 'Govt. Clients'],
];

// ==========================================
// Projects Component
// ==========================================

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter(
            (project) => project.category === activeFilter
          ),
    [activeFilter]
  );

  return (
    <>
      {/* ======================================
          Page Hero
      ====================================== */}

      <PageHero
        eyebrow="Our project portfolio"
        title="Proven track record"
        highlight="nationwide."
        description="Delivering mission-critical security and traffic infrastructure for India's leading government agencies."
      />

      {/* ======================================
          Statistics
      ====================================== */}

      <Box
        component="section"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background:
            'linear-gradient(110deg, #111a22, #202d36)',
          color: '#fff',
          py: '48px',

          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(110deg, transparent 20%, rgba(244,185,66,0.08) 50%, transparent 80%)',
            transform: 'translateX(-100%)',
            animation: 'stripShimmer 12s ease-in-out infinite',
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
          {statistics.map(([value, label], index) => (
            <Box
              key={label}
              sx={{
                position: 'relative',
                textAlign: 'center',
                borderRight:
                  index !== statistics.length - 1
                    ? '1px solid rgba(255,255,255,0.16)'
                    : 'none',
                transition: 'transform 0.4s ease',
                py: 1.5,

                '&:hover': {
                  transform: 'translateY(-5px)',
                },

                '&:hover strong': {
                  textShadow:
                    '0 0 22px rgba(244,189,78,0.35)',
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
                  transition:
                    'text-shadow 0.3s ease, transform 0.3s ease',
                }}
              >
                {value}
              </Typography>

              <Typography
                component="span"
                sx={{
                  fontSize: '10px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: '#c2d3dd',
                }}
              >
                {label}
              </Typography>
            </Box>
          ))}
        </Container>
      </Box>

      {/* ======================================
          Project Portfolio
      ====================================== */}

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
            eyebrow="Project portfolio"
            title="Experience across"
            highlight="sectors"
            description="Filter the project list by scope category. Project names and years follow the portfolio shown on the Sensecure website."
          />

          {/* Project Filters */}
          <Box
            role="group"
            aria-label="Filter projects"
            sx={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '9px',
              mx: 'auto',
              mb: '35px',
            }}
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <Box
                  component="button"
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  sx={{
                    border: '1px solid',
                    borderColor: isActive
                      ? colors.amber
                      : '#e4ddcf',
                    backgroundColor: isActive
                      ? colors.amber
                      : colors.surface,
                    color: isActive
                      ? '#161d22'
                      : '#59636a',
                    borderRadius: '30px',
                    px: '17px',
                    py: '9px',
                    fontFamily: 'inherit',
                    fontSize: '11px',
                    fontWeight: 700,
                    lineHeight: 1.4,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive
                      ? '0 7px 18px rgba(210,138,18,0.18)'
                      : 'none',

                    '&:hover': {
                      backgroundColor: colors.amber,
                      borderColor: colors.amber,
                      color: '#161d22',
                      boxShadow:
                        '0 7px 18px rgba(210,138,18,0.18)',
                    },

                    '&:focus-visible': {
                      outline: '2px solid #b97808',
                      outlineOffset: '3px',
                    },
                  }}
                >
                  {filter}
                </Box>
              );
            })}
          </Box>

          {/* Project Cards */}
          <Box
            aria-live="polite"
            sx={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(3, minmax(0, 1fr))',
              gap: '20px',

              '@media (max-width: 991px)': {
                gridTemplateColumns:
                  'repeat(2, minmax(0, 1fr))',
              },

              '@media (max-width: 767px)': {
                gridTemplateColumns: '1fr',
              },
            }}
          >
            {visibleProjects.map((project) => {
              const projectImage =
                projectImages[project.category] ||
                trafficIntersection;

              return (
                <Box
                  component="article"
                  className="project-card"
                  key={project.id}
                  sx={{
                    position: 'relative',
                    isolation: 'isolate',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    minHeight: '176px',
                    p: '24px 25px 22px',
                    overflow: 'hidden',
                    color: '#fff',
                    backgroundColor: '#111a22',
                    backgroundImage: `linear-gradient(90deg, rgba(10,20,28,0.88), rgba(10,20,28,0.12)), url("${projectImage}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: '1px solid rgba(210,138,18,0.45)',
                    borderRadius: '18px',
                    boxShadow: '0 9px 24px rgba(17,26,34,0.09)',
                    transition:
                      'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',

                    // Dark image overlay
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      inset: 0,
                      zIndex: 0,
                      pointerEvents: 'none',
                      borderRadius: 'inherit',
                      background:
                        'linear-gradient(90deg, rgba(10,20,28,0.94) 0%, rgba(10,20,28,0.79) 43%, rgba(10,20,28,0.12) 100%), linear-gradient(0deg, rgba(10,20,28,0.28), transparent 62%)',
                    },

                    // Hover pointer glow
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      inset: 0,
                      zIndex: 1,
                      opacity: 0,
                      pointerEvents: 'none',
                      borderRadius: 'inherit',
                      background:
                        'radial-gradient(360px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(255,190,66,0.22), transparent 58%)',
                      transition: 'opacity 0.3s ease',
                    },

                    '&:hover': {
                      transform: 'translateY(-7px)',
                      borderColor: '#e4a323',
                      boxShadow:
                        '0 18px 38px rgba(10,20,28,0.24)',
                    },

                    '&:hover::before': {
                      opacity: 1,
                    },

                    '& > *': {
                      position: 'relative',
                      zIndex: 2,
                      transform: 'translateZ(12px)',
                    },

                    '@media (max-width: 575px)': {
                      minHeight: '158px',
                      p: '19px',

                      '& .project-year': {
                        fontSize: '24px',
                      },

                      '& .project-title': {
                        fontSize: '16px',
                      },
                    },

                    '@media (prefers-reduced-motion: reduce)': {
                      transition: 'none',
                      '&::before': {
                        transition: 'none',
                      },
                    },
                  }}
                >
                  {/* Project Category */}
                  <Box
                    component="span"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      alignSelf: 'flex-start',
                      px: '13px',
                      py: '7px',
                      border: '1px solid rgba(255,190,66,0.72)',
                      borderRadius: '30px',
                      backgroundColor: 'rgba(9,19,27,0.5)',
                      color: '#ffc247',
                      fontSize: '10px',
                      fontWeight: 800,
                      letterSpacing: '0.8px',
                      textTransform: 'uppercase',
                      textShadow: '0 1px 8px #000',
                    }}
                  >
                    {project.category}
                  </Box>

                  {/* Project Details */}
                  <Box>
                    <Typography
                      component="div"
                      className="project-year"
                      sx={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '27px',
                        fontWeight: 800,
                        lineHeight: 1,
                        color: '#fff',
                        textShadow:
                          '0 2px 12px rgba(0,0,0,0.55)',
                      }}
                    >
                      {project.year}
                    </Typography>

                    <Typography
                      component="h3"
                      className="project-title"
                      sx={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '18px',
                        fontWeight: 800,
                        lineHeight: 1.3,
                        color: '#fff',
                        mt: '14px',
                        mb: '5px',
                        textShadow:
                          '0 2px 10px rgba(0,0,0,0.55)',
                      }}
                    >
                      {project.name}
                    </Typography>

                    <Typography
                      component="p"
                      sx={{
                        fontSize: '12px',
                        lineHeight: 1.5,
                        color: 'rgba(255,255,255,0.86)',
                        m: 0,
                        textShadow:
                          '0 1px 8px rgba(0,0,0,0.5)',
                      }}
                    >
                      Project portfolio entry · {project.year}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Project Count */}
          <Typography
            component="p"
            sx={{
              mt: '22px',
              mb: 0,
              textAlign: 'center',
              fontSize: '12px',
              lineHeight: 1.6,
              color: colors.muted,
            }}
          >
            Showing {visibleProjects.length} of {projects.length}{' '}
            portfolio entries
          </Typography>
        </Container>
      </Box>

      {/* ======================================
          Contact CTA
      ====================================== */}

      <Box
        component="section"
        sx={{
          position: 'relative',
          isolation: 'isolate',
          overflow: 'hidden',
          background:
            'linear-gradient(115deg, #111a22, #293943)',
          py: '65px',
          color: '#fff',

          // Radial glow
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: '-40%',
            zIndex: -1,
            pointerEvents: 'none',
            background:
              'radial-gradient(circle at 72% 45%, rgba(242,184,67,0.2), transparent 27%)',
            animation: `${ctaGlow} 8s ease-in-out infinite alternate`,
          },

          // Decorative circular rings
          '&::after': {
            content: '""',
            position: 'absolute',
            width: '370px',
            height: '370px',
            border: '1px solid rgba(243,195,93,0.2)',
            borderRadius: '50%',
            right: '5%',
            top: '-220px',
            zIndex: -1,
            pointerEvents: 'none',
            boxShadow:
              '0 0 0 45px rgba(243,195,93,0.04), 0 0 0 90px rgba(243,195,93,0.03)',
            animation: `${orbitFloat} 16s ease-in-out infinite alternate`,
          },

          '@media (max-width: 767px)': {
            py: '55px',
            '&::after': {
              right: '-130px',
              top: '-170px',
            },
          },

          '@media (prefers-reduced-motion: reduce)': {
            '&::before, &::after': {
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
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',

              '@media (max-width: 767px)': {
                flexDirection: 'column',
                alignItems: 'flex-start',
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
                  lineHeight: 1.2,
                  color: '#fff',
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
                  lineHeight: 1.7,
                  mb: 0,
                }}
              >
                Join government agencies that trust Sensecure
                for mission-critical infrastructure.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/contact"
              variant="contained"
              color="inherit"
              endIcon={<NorthEast />}
              sx={{
                position: 'relative',
                backgroundColor: '#fff',
                color: '#111a22',
                fontWeight: 800,
                fontSize: '12px',
                px: '21px',
                py: '13px',
                minWidth: '180px',
                borderRadius: '6px',
                textTransform: 'none',
                whiteSpace: 'nowrap',
                boxShadow: '0 10px 28px rgba(0,0,0,0.12)',
                transition: 'all 0.3s ease',

                '&:hover': {
                  backgroundColor: '#f3bd4e',
                  color: '#111a22',
                  transform: 'translateY(-3px)',
                  boxShadow:
                    '0 12px 25px rgba(0,0,0,0.18)',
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
