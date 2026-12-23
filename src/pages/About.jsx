
import { Box, Button, Container, Typography } from '@mui/material';
import { CheckCircle, NorthEast } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import trafficIntersection from '../assets/traffic-intersection.webp';

import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const milestones = [
  ['2001', 'Start-up phase'],
  ['2010', 'Growth phase'],
  ['2014', 'Scaling phase'],
  ['2016', 'Innovation phase'],
  ['2018', 'Partnership to Private Limited'],
  ['2020', 'Product expansion'],
  ['2022', 'Stepped in to Police Projects'],
  ['2023', 'Stepped in to Solar Projects'],
];

const clients = [
  'AIIMS',
  'CPWD',
  'Raipur Smart City',
  'Ratlam Nagar Nigam',
  'Ayodhya Nagar Nigam',
  'Mathura Nagar Nigam',
  'Firozabad Nagar Nigam',
  'Bhopal Traffic Police',
  'Jabalpur Smart City',
  'Jabalpur Traffic Police',
  'Bhopal Smart City',
  'Gwalior Smart City',
  'Gwalior Traffic Police',
  'Ujjain Smart City',
  'Ujjain Traffic Police',
  'Morena Municipal Corporation',
];

const certifications = [
  ['CMMI Maturity Level 3', 'Process Improvement Standard', true],
  ['ISO 14001:2015', 'Environmental Management System', true],
  ['ISO 9001:2015', 'Quality Management System', true],
  ['ISO 45001:2018', 'Occupational Health & Safety', true],
  ['ISO 20000:2011', 'IT Service Management', false],
  ['ISO 27001:2018', 'Information Security Management', false],
];


function AnimatedNumber({ value }) {
  const target = Number.parseInt(value, 10);
  const suffix = value.replace(String(target), '');
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId;
    let startTime;

    const duration = 1800;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(target * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <PageHero
  eyebrow="About Sensecure"
  title="Building smarter infrastructure"
  highlight="since 2001."
  description="Sensecure Integrated Solutions Pvt. Ltd. designs, manufactures and supplies high-quality traffic management systems for government projects across India."
/>

      {/* Who We Are */}
      <Box component="section" sx={{ py: { xs: 7, md: 12 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: '1.1fr 0.9fr',
              },
              alignItems: 'center',
              gap: { xs: 5, md: 7 },
            }}
          >
            <Box sx={{ position: 'relative', minWidth: 0 }}>
              <Box
                component="img"
                src={trafficIntersection}
                alt="Traffic infrastructure at an urban intersection"
                sx={{
                  display: 'block',
                  width: '100%',
                  height: { xs: 300, md: 430 },
                  objectFit: 'cover',
                  borderRadius: '16px',
                  boxShadow: '0 18px 50px rgba(7,39,61,0.10)',
                }}
              />

              <Box
                sx={{
                  position: 'absolute',
                  bottom: 25,
                  right: { xs: 10, md: -12 },
                  backgroundColor: '#fff',
                  padding: '18px 22px',
                  borderRadius: '12px',
                  boxShadow: '0 18px 50px rgba(7,39,61,0.10)',
                  fontWeight: 800,
                }}
              >
                <Typography
                  component="strong"
                  sx={{
                    display: 'block',
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '25px',
                    fontWeight: 800,
                    color: 'var(--teal)',
                  }}
                >
                  2001
                </Typography>
                Established
              </Box>
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: '10px',
                  letterSpacing: '2.5px',
                  fontWeight: 800,
                  color: 'var(--teal)',
                  textTransform: 'uppercase',
                }}
              >
                Who we are
              </Typography>

              <Typography
                component="h2"
                sx={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: { xs: '30px', md: '39px' },
                  lineHeight: 1.15,
                  fontWeight: 800,
                  letterSpacing: '-1.5px',
                  my: 2,
                  color: 'var(--ink)',
                }}
              >
                Pioneering Traffic Infrastructure Since{' '}
                <Box component="span" sx={{ color: 'var(--teal)' }}>
                  2001
                </Box>
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'var(--muted)',
                  fontSize: '14px',
                  lineHeight: 1.9,
                  mb: 2,
                }}
              >
                Sensecure Integrated Solutions Pvt. Ltd. has been at the
                forefront of traffic infrastructure development in India
                for over 20 years. We specialize in designing, manufacturing,
                and supplying high-quality traffic management systems for
                government projects across the nation.
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'var(--muted)',
                  fontSize: '14px',
                  lineHeight: 1.9,
                  mb: 3,
                }}
              >
                Our expertise spans traffic signal manufacturing, boom
                barrier systems, LED display solutions, project installation,
                maintenance services and technical support.
              </Typography>

              <Button
                component={Link}
                to="/services"
                variant="contained"
                endIcon={<NorthEast />}
                sx={{
                  backgroundColor: 'var(--teal)',
                  textTransform: 'none',
                  fontSize: '13px',
                  fontWeight: 800,
                  px: 3,
                  py: 1.5,
                  borderRadius: '6px',
                  transition: '0.3s ease',
                  '&:hover': {
                    backgroundColor: 'var(--teal)',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 25px rgba(7,127,145,0.2)',
                  },
                }}
              >
                Explore Our Expertise
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Statistics */}
      {/* Statistics */}
<Box
  component="section"
  sx={{
    backgroundColor: 'var(--navy)',
    color: '#fff',
    py: 6,
  }}
>
  <Container maxWidth="lg">
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)',
        },
      }}
    >
      {[
        ['3', 'Manufacturing Units'],
        ['60+', 'Engineers & Technicians'],
        ['6+', 'Certifications'],
        ['28', 'States Covered'],
      ].map(([value, label], index) => (
        <Box
          key={label}
          sx={{
            textAlign: 'center',
            py: 2,
            borderRight: {
              xs:
                index % 2 === 0
                  ? '1px solid rgba(255,255,255,0.16)'
                  : 0,
              md:
                index !== 3
                  ? '1px solid rgba(255,255,255,0.16)'
                  : 0,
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
              color: '#c39249',
            }}
          >
            <AnimatedNumber value={value} />
          </Typography>

          <Typography
            component="span"
            sx={{
              fontSize: '10px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#859fae',
            }}
          >
            {label}
          </Typography>
        </Box>
      ))}
    </Box>
  </Container>
</Box>

      {/* Company Journey */}
      <Box
        component="section"
        sx={{
          py: { xs: 7, md: 12 },
          backgroundColor: 'var(--soft)',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Our journey"
            title="Milestones"
            highlight="achieved"
            description="Key milestones described in the company profile."
          />

          <Box
            sx={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(4, minmax(0, 1fr))',
              },
              gap: 2.5,
              mt: 5,
              '&::before': {
                content: '""',
                position: 'absolute',
                top: '17px',
                left: '3%',
                right: '3%',
                height: '2px',
                backgroundColor: '#d8e9ec',
                display: { xs: 'none', md: 'block' },
              },
            }}
          >
            {milestones.map(([year, description]) => (
              <Box
                key={year}
                sx={{
                  position: 'relative',
                  pt: '48px',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '8px',
                    left: 0,
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--teal)',
                    border: '5px solid #d8f3f4',
                    boxShadow: '0 0 0 2px white',
                  },
                }}
              >
                <Typography
                  component="strong"
                  sx={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '25px',
                    fontWeight: 800,
                    color: 'var(--teal)',
                  }}
                >
                  {year}
                </Typography>

                <Typography
                  component="p"
                  sx={{
                    fontSize: '12px',
                    color: 'var(--muted)',
                    lineHeight: 1.6,
                    mt: 1,
                  }}
                >
                  {description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Certifications */}
      <Box component="section" sx={{ py: { xs: 7, md: 12 } }}>
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Certifications & standards"
            title="Quality"
            highlight="assured"
            description="Our commitment to quality is reflected in the certifications and standards listed in the company profile."
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
              },
              gap: 2,
              mt: 5,
            }}
          >
            {certifications.map(([name, detail, certified]) => (
              <Box
                key={name}
                sx={{
                  backgroundColor: '#fff',
                  border: '1px solid var(--line)',
                  borderRadius: '12px',
                  p: 2.75,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.75,
                  transition: '0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 'var(--shadow)',
                    borderColor: '#c4e5e9',
                  },
                }}
              >
                <Box
                  sx={{
                    flex: '0 0 34px',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    backgroundColor: '#e4f7f8',
                    color: 'var(--teal)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <CheckCircle fontSize="small" />
                </Box>

                <Box>
                  <Typography
                    component="b"
                    sx={{
                      display: 'block',
                      fontFamily: 'Manrope, sans-serif',
                      fontSize: '13px',
                      fontWeight: 800,
                    }}
                  >
                    {name}
                  </Typography>

                  <Typography
                    component="small"
                    sx={{
                      display: 'block',
                      color: 'var(--muted)',
                      fontSize: '10px',
                      lineHeight: 1.5,
                      mt: 0.5,
                    }}
                  >
                    {detail}
                    {certified && ' · Certified'}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Clients */}
      <Box
        component="section"
        sx={{
          py: { xs: 7, md: 12 },
          backgroundColor: 'var(--soft)',
        }}
      >
        <Container maxWidth="lg">
          <SectionHeading
            eyebrow="Trusted by government"
            title="Our esteemed"
            highlight="clients"
            description="Proud to serve India's leading government organizations."
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, minmax(0, 1fr))',
                sm: 'repeat(3, minmax(0, 1fr))',
                md: 'repeat(4, minmax(0, 1fr))',
              },
              gap: 1.75,
              mt: 5,
            }}
          >
            {clients.map((client) => (
              <Box
                key={client}
                sx={{
                  minHeight: '70px',
                  p: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--ink)',
                  backgroundColor: '#fff',
                  border: '1px solid var(--line)',
                  borderRadius: '12px',
                  transition: '0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    borderColor: 'var(--teal)',
                    boxShadow: 'var(--shadow)',
                  },
                }}
              >
                {client}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Contact CTA */}
<Box
  component="section"
  sx={{
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(110deg, #111d27 0%, #293737 100%)',
    color: '#fff',
    py: { xs: 6, md: 8 },
    minHeight: { xs: 'auto', md: '200px' },
    display: 'flex',
    alignItems: 'center',

    '&::after': {
      content: '""',
      position: 'absolute',
      width: { xs: '300px', md: '570px' },
      height: { xs: '300px', md: '570px' },
      border: '1px solid rgba(205, 174, 91, 0.12)',
      borderRadius: '50%',
      right: { xs: '-150px', md: '4%' },
      top: { xs: '-150px', md: '-370px' },
      boxShadow: `
        0 0 0 45px rgba(205,174,91,0.035),
        0 0 0 90px rgba(205,174,91,0.025)
      `,
      pointerEvents: 'none',
    },
  }}
>
  <Container
    maxWidth={false}
    sx={{
      width: {
        xs: 'calc(100% - 40px)',
        md: 'calc(100% - 164px)',
      },
      maxWidth: '1728px',
      mx: 'auto',
      px: 0,
    }}
  >
    <Box
      sx={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        alignItems: { xs: 'flex-start', md: 'center' },
        justifyContent: 'space-between',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 3,
      }}
    >
      {/* CTA Text */}
      <Box>
        <Typography
          component="h2"
          sx={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: {
              xs: '20px',
              sm: '24px',
              md: '32px',
              lg: '38px',
            },
            lineHeight: 1.2,
            fontWeight: 600,
            letterSpacing: '-2px',
            color: '#fff',
            mb: 1.5,
          }}
        >
          Let's build dependable infrastructure.
        </Typography>

        <Typography
          component="p"
          sx={{
            color: '#d1d9dd',
            fontSize: { xs: '10px', md: '14px' },
            lineHeight: 1.7,
            mb: 0,
          }}
        >
          Connect with Sensecure for your next project.
        </Typography>
      </Box>

      {/* Contact Button */}
      <Button
        component={Link}
        to="/contact"
        variant="contained"
        endIcon={<NorthEast />}
        sx={{
          backgroundColor: '#fff',
          color: '#111d27',
          fontWeight: 600,
          fontSize: '15px',
          px: 2,
          py: { xs: 0.5, md: 1 },
minHeight: { xs: 'auto', md: '20px' },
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
        Contact Our Team
      </Button>
    </Box>
  </Container>
</Box>
    </>
  );
}
