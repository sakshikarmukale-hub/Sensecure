
import { Box, Button, Container, Typography } from '@mui/material';
import trafficSignalRoad from '../assets/traffic-signal-road.webp';

import {
  BuildCircle,
  Engineering,
  Factory,
  HeadsetMic,
  Lan,
  NorthEast,
  SettingsSuggest,
  CheckCircle,
} from '@mui/icons-material';

import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const services = [
  {
    icon: <Factory />,
    title: 'Traffic Signal Manufacturing',
    text: 'Design, manufacture and supply of advanced LED traffic signal lights with smart controllers and wireless connectivity for efficient traffic management.',
  },
  {
    icon: <BuildCircle />,
    title: 'Boom Barrier Systems',
    text: 'Automatic boom barrier systems with magnetic locks, remote control and integration with access-control systems for parking lots and toll plazas.',
  },
  {
    icon: <Lan />,
    title: 'LED Display Solutions',
    text: 'High-brightness LED displays and variable message signs for traffic information, highway guidance and commercial applications.',
  },
  {
    icon: <Engineering />,
    title: 'Project Installation',
    text: 'Project installation for traffic and infrastructure systems, supporting deployment across government and public-sector environments.',
  },
  {
    icon: <SettingsSuggest />,
    title: 'Maintenance Services',
    text: 'Maintenance services for installed systems, supporting continuity and reliable operation.',
  },
  {
    icon: <HeadsetMic />,
    title: 'Technical Support',
    text: 'Technical support for traffic infrastructure products and integrated systems.',
  },
];

const capabilities = [
  'Manufacturing and supply',
  'Project installation',
  'Maintenance services',
  'Technical support',
];

export default function Services() {
  return (
    <>
      {/* Page Hero */}
      <PageHero
  eyebrow="What we do"
  title="End-to-end"
  highlight="infrastructure"
  secondLine="capabilities."
  description="From manufacturing and installation to maintenance and technical support, our expertise supports traffic infrastructure projects."
/>

      {/* Our Expertise */}
      <Box
        component="section"
        sx={{
          py: { xs: 7, md: 12 },
          backgroundColor: '#fff',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Our expertise"
            title="Solutions backed by"
            highlight="execution"
            description="Service areas listed in the Sensecure company profile."
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(3, minmax(0, 1fr))',
              },
              gap: 2.75,
              mt: 5,
            }}
          >
            {services.map((service, index) => (
              <Box
                component="article"
                key={service.title}
                sx={{
                  position: 'relative',
                  height: '100%',
                  minHeight: { xs: 'auto', md: '300px' },
                  p: { xs: 2.75, md: 3.5 },
                  backgroundColor: '#fffefa',
                  border: '1px solid #e8e2d7',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  transition: 'all 0.35s ease',

                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 22px 55px rgba(20,27,32,0.13)',
                    borderColor: 'rgba(210,138,18,0.35)',
                  },

                  '&:hover .service-icon': {
                    backgroundColor: '#d28a12',
                    color: '#fff',
                    transform: 'translateY(-4px) rotate(-5deg) scale(1.07)',
                  },
                }}
              >
                {/* Service Icon */}
                <Box
                  className="service-icon"
                  sx={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    backgroundColor: '#fbf0d8',
                    color: '#a96e08',
                    display: 'grid',
                    placeItems: 'center',
                    mb: 2.5,
                    transition: 'all 0.35s ease',
                    '& svg': {
                      fontSize: '25px',
                    },
                  }}
                >
                  {service.icon}
                </Box>

                {/* Service Number */}
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    backgroundColor: '#fbf0d8',
                    color: '#a96e08',
                    borderRadius: '30px',
                    px: 1.5,
                    py: 0.7,
                    fontSize: '9px',
                    fontWeight: 800,
                    letterSpacing: '0.8px',
                    textTransform: 'uppercase',
                    mb: 2,
                  }}
                >
                  {String(index + 1).padStart(2, '0')} / Expertise
                </Box>

                {/* Service Title */}
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '17px',
                    fontWeight: 800,
                    lineHeight: 1.4,
                    color: '#202a32',
                    mb: 1.5,
                  }}
                >
                  {service.title}
                </Typography>

                {/* Service Description */}
                <Typography
                  component="p"
                  sx={{
                    fontSize: '12px',
                    lineHeight: 1.85,
                    color: '#68727a',
                    mb: 0,
                  }}
                >
                  {service.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Integrated Capability */}
      <Box
        component="section"
        sx={{
          py: { xs: 7, md: 12 },
          backgroundColor: '#f4f8fa',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: 'repeat(2, minmax(0, 1fr))',
              },
              alignItems: 'center',
              gap: { xs: 5, md: 6 },
            }}
          >
            {/* Traffic Image */}
            <Box
              sx={{
                position: 'relative',
                minWidth: 0,
              }}
            >
              <Box
                component="img"
                src={trafficSignalRoad}
                alt="Traffic signal infrastructure"
                sx={{
                  display: 'block',
                  width: '100%',
                  height: { xs: '280px', sm: '350px', md: '430px' },
                  objectFit: 'cover',
                  objectPosition: 'center',
                  borderRadius: '16px',
                  boxShadow: '0 22px 55px rgba(20,27,32,0.13)',
                }}
              />
            </Box>

            {/* Capability Content */}
            <Box>
              <Typography
                component="div"
                sx={{
                  fontSize: '10px',
                  letterSpacing: '2.5px',
                  fontWeight: 800,
                  color: '#b97808',
                  textTransform: 'uppercase',
                  mb: 1.5,
                }}
              >
                Integrated capability
              </Typography>

              <Typography
                component="h2"
                sx={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: {
                    xs: '30px',
                    md: '39px',
                  },
                  lineHeight: 1.15,
                  fontWeight: 800,
                  letterSpacing: '-1.5px',
                  color: '#202a32',
                  mb: 2,
                }}
              >
                Supporting critical infrastructure{' '}
                <Box
                  component="span"
                  sx={{
                    color: '#b97808',
                  }}
                >
                  across India
                </Box>
              </Typography>

              <Typography
                component="p"
                sx={{
                  fontSize: '14px',
                  lineHeight: 1.9,
                  color: '#68727a',
                  mb: 2.5,
                }}
              >
                Sensecure's product and service portfolio includes traffic
                signals, boom barriers, displays, PA systems, outdoor
                enclosures, blinkers and associated infrastructure.
              </Typography>

              {/* Capability List */}
              <Box
                component="ul"
                sx={{
                  listStyle: 'none',
                  p: 0,
                  m: 0,
                  mb: 3,

                  '& li': {
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    mb: 1.5,
                    fontSize: '13px',
                    color: '#405667',
                  },
                }}
              >
                {capabilities.map((item) => (
                  <Box component="li" key={item}>
                    <CheckCircle
                      sx={{
                        color: '#d99b25',
                        fontSize: '18px',
                      }}
                    />
                    {item}
                  </Box>
                ))}
              </Box>

              <Button
                component={Link}
                to="/contact"
                variant="contained"
                endIcon={<NorthEast />}
                sx={{
                  backgroundColor: '#b97808',
                  color: '#fff',
                  textTransform: 'none',
                  fontSize: '13px',
                  fontWeight: 800,
                  px: 3,
                  py: 1.5,
                  borderRadius: '6px',
                  transition: 'all 0.3s ease',

                  '&:hover': {
                    backgroundColor: '#956207',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 25px rgba(184,121,8,0.2)',
                  },
                }}
              >
                Discuss a Requirement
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
          overflow: 'hidden',
          background: 'linear-gradient(110deg, #111a22, #293943)',
          color: '#fff',
          py: { xs: 4, md: 5 },
          minHeight: { xs: 'auto', md: '240px' },
          display: 'flex',
          alignItems: 'center',

          '&::after': {
            content: '""',
            position: 'absolute',
            width: { xs: '300px', md: '570px' },
            height: { xs: '300px', md: '570px' },
            border: '1px solid rgba(243,195,93,0.2)',
            borderRadius: '50%',
            right: { xs: '-150px', md: '4%' },
            top: { xs: '-150px', md: '-370px' },
            boxShadow:
              '0 0 0 45px rgba(243,195,93,0.04), 0 0 0 90px rgba(243,195,93,0.03)',
            pointerEvents: 'none',
          },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              alignItems: {
                xs: 'flex-start',
                md: 'center',
              },
              justifyContent: 'space-between',
              flexDirection: {
                xs: 'column',
                md: 'row',
              },
              gap: 3,
            }}
          >
            <Box>
              <Typography
                component="h2"
                sx={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: {
                    xs: '30px',
                    sm: '38px',
                    md: '42px',
                  },
                  lineHeight: 1.2,
                  fontWeight: 800,
                  letterSpacing: '-1px',
                  color: '#fff',
                  mb: 1.5,
                }}
              >
                Need a project partner?
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: '#d5d8d9',
                  fontSize: { xs: '14px', md: '15px' },
                  lineHeight: 1.7,
                  mb: 0,
                }}
              >
                Talk to our team about your infrastructure requirements.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/contact"
              variant="contained"
              endIcon={<NorthEast />}
              sx={{
                backgroundColor: '#fff',
                color: '#111a22',
                fontWeight: 800,
                fontSize: '14px',
                px: 4,
                py: 1.8,
                minWidth: '180px',
                borderRadius: '8px',
                textTransform: 'none',
                whiteSpace: 'nowrap',
                boxShadow: 'none',
                transition: 'all 0.3s ease',

                '&:hover': {
                  backgroundColor: '#e9edef',
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 25px rgba(0,0,0,0.18)',
                },
              }}
            >
              Get in Touch
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}
