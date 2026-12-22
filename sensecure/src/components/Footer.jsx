import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  IconButton,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/EmailOutlined';
import PhoneIcon from '@mui/icons-material/PhoneOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocationOnIcon from '@mui/icons-material/LocationOnOutlined';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { sensecureLogo as logo } from '../assets/Assets';

const C = {
  bg:           '#0d151c',
  bodyText:     '#adc0cb',
  linkHover:    '#f3bd4e',
  headText:     '#ffffff',
  amber:        '#f3bd4e',
  divider:      'rgba(255,255,255,0.12)',
  socialBorder: 'rgba(255,255,255,0.21)',
  certColor:    '#f3bd4e',
  iconColor:    '#f3bd4e',
};

const exploreLinks = [
  { label: 'About us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact',  href: '/contact' },
];

const productLinks = [
  { label: 'Traffic Signal Systems', href: '/products#traffic-signals' },
  { label: 'Boom Barriers',          href: '/products#boom-barriers' },
  { label: 'Commercial Displays',    href: '/products#displays' },
  { label: 'Public Address System',  href: '/products#pa-system' },
];

const linkSx = {
  display: 'block',
  color: C.bodyText,
  fontSize: '11px',
  lineHeight: '17px',
  mb: '12px',
  textDecoration: 'none',
  fontFamily: '"DM Sans", sans-serif',
  transition: 'color 0.25s, transform 0.25s',
  '&:hover': { color: C.linkHover, transform: 'translateX(4px)' },
};

const ColHead = ({ children }) => (
  <Typography sx={{
    fontFamily: '"Manrope", sans-serif',
    fontWeight: 800,
    fontSize: '13px',
    lineHeight: 1.7,
    color: C.headText,
    mb: '18px',
    mt: '6px',
    letterSpacing: '0.2px',
  }}>
    {children}
  </Typography>
);

export default function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Box
        component="footer"
        sx={{
          background: C.bg,
          color: '#fff',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0, left: 0,
            width: '100%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #e2a126, transparent)',
            opacity: 0.6,
          },
        }}
      >
        <Container
          maxWidth={false}
          disableGutters
          sx={{ maxWidth: '1180px', width: '100%', mx: 'auto', px: { xs: '20px', sm: '32px' } }}
        >

          {/* ── Main grid ── */}
          <Box
            sx={{
              pt: { xs: '48px', md: '65px' },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr 1fr', md: '1.4fr 0.6fr 1fr 1.1fr' },
              columnGap: { xs: '16px', md: '48px' },
              rowGap: { xs: '32px', md: 0 },
            }}
          >

            {/* Col 1 — Brand */}
            <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
              {/* Logo */}
              <Link href="/" sx={{ display: 'inline-block', mb: '20px' }}>
                <Box
                  component="img"
                  src={logo}
                  alt="Sensecure logo"
                  sx={{
                    width: 124,
                    height: 60,
                    objectFit: 'contain',
                    display: 'block',
                    borderRadius: '2px',
                    background: '#fff',
                  }}
                />
              </Link>

              {/* Tagline */}
              <Typography sx={{
                fontSize: '12px',
                lineHeight: 1.75,
                color: C.bodyText,
                maxWidth: '302px',
                mb: '19px',
                fontFamily: '"DM Sans", sans-serif',
              }}>
                Premier manufacturer and supplier of traffic infrastructure
                solutions for government projects across India since 2001.
              </Typography>

              {/* Social icons */}
              <Box sx={{ display: 'flex', gap: '9px' }}>
                {[
                  { Icon: EmailIcon,    href: 'mailto:info@sensecure.in', label: 'Email' },
                  { Icon: PhoneIcon,    href: 'tel:07554244139',          label: 'Call' },
                  { Icon: WhatsAppIcon, href: 'https://wa.me/918178119860', label: 'WhatsApp' },
                ].map(({ Icon, href, label }) => (
                  <IconButton
                    key={label}
                    component="a"
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    size="small"
                    sx={{
                      width: 35, height: 35,
                      border: `1px solid ${C.socialBorder}`,
                      borderRadius: '50%',
                      color: C.bodyText,
                      transition: 'transform 0.3s, background 0.3s, border-color 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px) rotate(-6deg)',
                        background: '#d28a12',
                        borderColor: '#d28a12',
                        color: '#111a22',
                      },
                    }}
                  >
                    <Icon sx={{ fontSize: 15 }} />
                  </IconButton>
                ))}
              </Box>
            </Box>

            {/* Col 2 — Explore */}
            <Box>
              <ColHead>Explore</ColHead>
              {exploreLinks.map(({ label, href }) => (
                <Link key={label} href={href} sx={linkSx}>{label}</Link>
              ))}
            </Box>

            {/* Col 3 — Products */}
            <Box>
              <ColHead>Products</ColHead>
              {productLinks.map(({ label, href }) => (
                <Link key={label} href={href} sx={linkSx}>{label}</Link>
              ))}
            </Box>

            {/* Col 4 — Contact  (icon on its own line, text below; address icon inline) */}
            <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
              <ColHead>Contact</ColHead>

              {/* Phone */}
              <Box sx={{ mb: '19px' }}>
                <PhoneIcon sx={{ fontSize: 15, color: C.iconColor, display: 'block', mb: '8px' }} />
                <Link href="tel:07554244139" sx={{ ...linkSx, lineHeight: '19px', mb: 0 }}>
                  0755 424 4139
                </Link>
              </Box>

              {/* Email */}
              <Box sx={{ mb: '19px' }}>
                <EmailIcon sx={{ fontSize: 15, color: C.iconColor, display: 'block', mb: '8px' }} />
                <Link href="mailto:info@sensecure.in" sx={{ ...linkSx, lineHeight: '19px', mb: 0 }}>
                  info@sensecure.in
                </Link>
              </Box>

              {/* Address */}
              <Box sx={{ mb: '19px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <LocationOnIcon sx={{ fontSize: 15, color: C.iconColor, flexShrink: 0 }} />
                <Typography sx={{
                  fontSize: '11px',
                  color: C.bodyText,
                  lineHeight: '19px',
                  fontFamily: '"DM Sans", sans-serif',
                }}>
                  Arera Colony, Madhya Pradesh 462016, India
                </Typography>
              </Box>
            </Box>

          </Box>

          {/* ── Bottom bar ── */}
          <Box sx={{
            mt: '40px',
            borderTop: `1px solid ${C.divider}`,
            pt: '21px',
            pb: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '8px',
          }}>
            <Typography sx={{
              fontSize: '10px',
              color: '#8ea6b4',
              fontFamily: '"DM Sans", sans-serif',
            }}>
              © {year} Sensecure Integrated Solutions Pvt. Ltd. All rights reserved.
            </Typography>
            <Typography sx={{
              fontSize: '10px',
              color: C.certColor,
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 700,
            }}>
              ISO 9001:2015 Certified
            </Typography>
          </Box>

        </Container>
      </Box>

      {/* ── Back to top ── */}
      <IconButton
        component="a"
        href="#"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        aria-label="Back to top"
        sx={{
          position: 'fixed',
          right: '18px',
          bottom: '18px',
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: '#d28a12',
          color: '#111a22',
          zIndex: 500,
          opacity: showTop ? 1 : 0,
          visibility: showTop ? 'visible' : 'hidden',
          transform: showTop ? 'none' : 'translateY(10px)',
          boxShadow: '0 8px 20px rgba(210,138,18,0.35)',
          transition: 'opacity 0.3s, visibility 0.3s, transform 0.3s, background 0.3s',
          '&:hover': {
            background: '#111a22',
            color: '#f3bd4e',
            transform: 'translateY(-5px)',
          },
        }}
      >
        <ArrowUpwardIcon sx={{ fontSize: 17 }} />
      </IconButton>
    </>
  );
}