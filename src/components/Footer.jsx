
import {
  Box,
  Container,
  Grid,
  Link as MuiLink,
  Stack,
  Typography,
} from '@mui/material';

import {
  EmailOutlined,
  LocationOnOutlined,
  PhoneOutlined,
  WhatsApp,
} from '@mui/icons-material';

import { Link } from 'react-router-dom';
import sensecureLogo from '../assets/sensecure-logo.png';

const products = [
  ['Traffic Signal Systems', '/products#traffic-signals'],
  ['Boom Barriers', '/products#boom-barriers'],
  ['Commercial Displays', '/products#displays'],
  ['Public Address System', '/products#pa-system'],
];

const exploreLinks = [
  ['About us', '/about'],
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['Contact', '/contact'],
];

const socialLinks = [
  {
    icon: <EmailOutlined fontSize="small" />,
    href: 'mailto:info@sensecure.in',
    label: 'Email',
  },
  {
    icon: <PhoneOutlined fontSize="small" />,
    href: 'tel:07554244139',
    label: 'Call',
  },
  {
    icon: <WhatsApp fontSize="small" />,
    href: 'https://wa.me/918178119860',
    label: 'WhatsApp',
    external: true,
  },
];

const footerHeadingStyles = {
  fontFamily: 'Manrope, sans-serif',
  fontSize: '13px',
  fontWeight: 800,
  color: '#fff',
  mt: 0.75,
  mb: 2.5,
};

const footerLinkStyles = {
  display: 'block',
  width: 'fit-content',
  color: '#adc0cb',
  fontSize: '11px',
  fontWeight: 400,
  textDecoration: 'none',
  my: 1.5,
  transition: 'color 0.25s ease, transform 0.25s ease',

  '&:hover': {
    color: '#f3bd4e',
    transform: 'translateX(4px)',
    textDecoration: 'none',
  },
};

const contactRowStyles = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 1.25,
  mb: 2,
  color: '#adc0cb',
  fontSize: '11px',
  lineHeight: 1.8,

  '& .MuiSvgIcon-root': {
    color: '#f3bd4e',
    fontSize: '17px',
    flex: '0 0 auto',
    mt: 0.25,
  },

  '& a': {
    color: '#adc0cb',
    textDecoration: 'none',
    transition: 'color 0.25s ease',
    '&:hover': {
      color: '#f3bd4e',
    },
  },
};

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#0d151c',
        color: '#fff',
        pt: { xs: 6, md: 8 },
        pb: 0,

        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '1px',
          background:
            'linear-gradient(90deg, transparent, #e2a126, transparent)',
          opacity: 0.6,
        },
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 4, md: 4 }}
        >
          {/* Company Information */}
          <Grid item xs={12} md={4}>
            <Box
              component={Link}
              to="/"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                '&:hover img': {
                  transform: 'translateY(-2px) scale(1.025)',
                },
              }}
            >
              <Box
                component="img"
                src={sensecureLogo}
                alt="Sensecure logo"
                sx={{
                  width: '135px',
                  height: '58px',
                  objectFit: 'contain',
                  objectPosition: 'left center',
                  transition: 'transform 0.35s ease',
                }}
              />
            </Box>

            <Typography
              component="p"
              sx={{
                fontSize: '12px',
                lineHeight: 1.8,
                color: '#adc0cb',
                maxWidth: '310px',
                my: 2.5,
              }}
            >
              Premier manufacturer and supplier of traffic
              infrastructure solutions for government projects
              across India since 2001.
            </Typography>

            {/* Social Links */}
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: 'center',
              }}
            >
              {socialLinks.map((social) => (
                <Box
                  component="a"
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer' : undefined}
                  aria-label={social.label}
                  sx={{
                    width: '34px',
                    height: '34px',
                    display: 'grid',
                    placeItems: 'center',
                    border: '1px solid rgba(255,255,255,0.21)',
                    borderRadius: '50%',
                    color: '#adc0cb',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',

                    '&:hover': {
                      transform: 'translateY(-4px) rotate(-6deg)',
                      backgroundColor: '#d28a12',
                      borderColor: '#d28a12',
                      color: '#111a22',
                    },
                  }}
                >
                  {social.icon}
                </Box>
              ))}
            </Stack>
          </Grid>

          {/* Explore Links */}
          <Grid item xs={6} md={2}>
            <Typography
              component="h6"
              sx={footerHeadingStyles}
            >
              Explore
            </Typography>

            {exploreLinks.map(([label, path]) => (
              <MuiLink
                component={Link}
                to={path}
                key={path}
                sx={footerLinkStyles}
              >
                {label}
              </MuiLink>
            ))}
          </Grid>

          {/* Products Links */}
          <Grid item xs={6} md={3}>
            <Typography
              component="h6"
              sx={footerHeadingStyles}
            >
              Products
            </Typography>

            {products.map(([label, path]) => (
              <MuiLink
                component={Link}
                to={path}
                key={path}
                sx={footerLinkStyles}
              >
                {label}
              </MuiLink>
            ))}
          </Grid>

          {/* Contact Information */}
          <Grid item xs={12} md={3}>
            <Typography
              component="h6"
              sx={footerHeadingStyles}
            >
              Contact
            </Typography>

            <Stack spacing={0}>
              <Box sx={contactRowStyles}>
                <PhoneOutlined />
                <Box component="span">
                  <MuiLink
                    href="tel:07554244139"
                    underline="none"
                  >
                    0755 424 4139
                  </MuiLink>
                </Box>
              </Box>

              <Box sx={contactRowStyles}>
                <EmailOutlined />
                <Box component="span">
                  <MuiLink
                    href="mailto:info@sensecure.in"
                    underline="none"
                  >
                    info@sensecure.in
                  </MuiLink>
                </Box>
              </Box>

              <Box sx={contactRowStyles}>
                <LocationOnOutlined />
                <Box component="span">
                  Arera Colony, Madhya Pradesh 462016, India
                </Box>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        {/* Footer Bottom */}
        <Box
          sx={{
            mt: 5.25,
            borderTop: '1px solid rgba(255,255,255,0.12)',
            py: 2.5,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: {
              xs: 'column',
              sm: 'row',
            },
            gap: 1.5,
            color: '#8ea6b4',
            fontSize: '10px',
          }}
        >
          <Typography
            component="span"
            sx={{
              fontSize: 'inherit',
              color: 'inherit',
              textAlign: { xs: 'center', sm: 'left' },
            }}
          >
            © {new Date().getFullYear()} Sensecure Integrated
            Solutions Pvt. Ltd. All rights reserved.
          </Typography>

          <Typography
            component="span"
            sx={{
              fontSize: 'inherit',
              fontWeight: 700,
              color: '#f3bd4e',
            }}
          >
            ISO 9001:2015 Certified
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
