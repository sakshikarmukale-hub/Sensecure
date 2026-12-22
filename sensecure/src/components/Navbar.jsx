import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Button,
  useMediaQuery,
  useTheme,
  Container,
} from '@mui/material';
import MenuIcon      from '@mui/icons-material/Menu';
import CloseIcon     from '@mui/icons-material/Close';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import { sensecureLogo as logo } from '../assets/Assets';

const NAV_LINKS = [
  { label: 'Home',     to: '/'         },
  { label: 'About',    to: '/about'    },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Products', to: '/products' },
];

const COLORS = {
  headerBg:         'rgba(251,250,246,0.96)',
  headerBgScrolled: 'rgba(251,250,246,0.985)',
  borderColor:      '#e9e2d6',
  navText:          '#35414a',
  navActive:        '#b97808',
  amber:            '#e2a126',
  amberBtn:         '#d28a12',
  amberBtnHover:    '#b97808',
  drawerBg:         '#fbfaf6',
};

export default function Navbar() {
  const theme    = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const location = useLocation();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled,   setScrolled]   = useState(false);

  // Active check: exact match for '/', startsWith for others
  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer whenever route changes
  useEffect(() => { setDrawerOpen(false); }, [location.pathname]);

  /* ── Desktop nav-link style ── */
  const navLinkSx = (to) => ({
    fontSize: '13px',
    fontWeight: 700,
    fontFamily: '"DM Sans", sans-serif',
    color: isActive(to) ? COLORS.navActive : COLORS.navText,
    px: '12px',
    py: '13px',
    position: 'relative',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    display: 'inline-block',
    '&::after': {
      content: '""',
      position: 'absolute',
      left: '12px',
      right: '12px',
      bottom: '6px',
      height: '2px',
      background: COLORS.amber,
      boxShadow: '0 0 10px rgba(226,161,38,0.3)',
      transform: isActive(to) ? 'scaleX(1)' : 'scaleX(0)',
      transformOrigin: 'left',
      transition: 'transform 0.25s ease',
    },
    '&:hover': { color: COLORS.navActive },
    '&:hover::after': { transform: 'scaleX(1)' },
  });

  /* ── CTA Button ── */
  const ctaButtonSx = {
    ml: '12px',
    px: '21px',
    py: '13px',
    fontSize: '12px',
    fontWeight: 800,
    fontFamily: '"DM Sans", sans-serif',
    letterSpacing: '0.3px',
    textTransform: 'none',
    background: COLORS.amberBtn,
    color: '#151b20',
    borderRadius: '6px',
    border: `1px solid ${COLORS.amberBtn}`,
    lineHeight: 1.2,
    position: 'relative',
    overflow: 'hidden',
    transition: 'transform 0.25s, box-shadow 0.25s, background 0.25s',
    '&:hover': {
      background: COLORS.amberBtnHover,
      border: `1px solid ${COLORS.amberBtnHover}`,
      color: '#fff',
      transform: 'translateY(-3px)',
      boxShadow: '0 12px 25px rgba(210,138,18,0.3)',
    },
    '&:active': { transform: 'translateY(-1px)' },
  };

  /* ── Mobile Drawer ── */
  const mobileDrawer = (
    <Drawer
      anchor="right"
      open={drawerOpen}
      onClose={() => setDrawerOpen(false)}
      ModalProps={{ keepMounted: true }}
      PaperProps={{
        sx: {
          width: 280,
          background: COLORS.drawerBg,
          borderLeft: `1px solid ${COLORS.borderColor}`,
        },
      }}
    >
      {/* Drawer header */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 2.5, py: 2,
        borderBottom: `1px solid ${COLORS.borderColor}`,
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <Box
            component="img"
            src={logo}
            alt="Sensecure"
            sx={{ width: 140, height: 46, objectFit: 'contain', objectPosition: 'left center' }}
          />
        </Link>
        <IconButton
          onClick={() => setDrawerOpen(false)}
          size="small"
          sx={{ color: COLORS.navText }}
          aria-label="Close menu"
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Nav items */}
      <List disablePadding sx={{ px: 1.5, pt: 1.5 }}>
        {NAV_LINKS.map(({ label, to }) => (
          <ListItem key={to} disablePadding>
            <ListItemButton
              component={Link}
              to={to}
              sx={{
                borderRadius: '8px',
                mb: '2px',
                color: isActive(to) ? COLORS.navActive : COLORS.navText,
                fontWeight: isActive(to) ? 800 : 700,
                background: isActive(to) ? 'rgba(210,138,18,0.08)' : 'transparent',
                '&:hover': {
                  background: 'rgba(210,138,18,0.06)',
                  color: COLORS.navActive,
                },
              }}
            >
              <ListItemText
                primary={label}
                primaryTypographyProps={{
                  fontSize: '14px',
                  fontWeight: 'inherit',
                  fontFamily: '"DM Sans", sans-serif',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}

        {/* Mobile CTA */}
        <ListItem sx={{ pt: 2, pb: 1.5 }}>
          <Button
            component={Link}
            to="/contact"
            fullWidth
            endIcon={<NorthEastIcon sx={{ fontSize: '14px !important' }} />}
            sx={{ ...ctaButtonSx, ml: 0, width: '100%', justifyContent: 'center' }}
          >
            Let's Talk
          </Button>
        </ListItem>
      </List>
    </Drawer>
  );

  return (
    <>
      <AppBar
        component="header"
        position="sticky"
        elevation={0}
        sx={{
          background: scrolled ? COLORS.headerBgScrolled : COLORS.headerBg,
          borderBottom: `1px solid ${scrolled ? 'rgba(8,43,69,0.09)' : COLORS.borderColor}`,
          boxShadow: scrolled ? '0 12px 38px rgba(7,39,61,0.11)' : 'none',
          backdropFilter: 'blur(16px)',
          transition: 'background 0.35s ease, box-shadow 0.35s ease',
          zIndex: theme.zIndex.appBar,
          left: 0, right: 0, width: '100%', m: 0,
        }}
      >
        <Container
          maxWidth={false}
          disableGutters
          sx={{ maxWidth: '1180px', width: '100%', mx: 'auto', px: { xs: '16px', sm: '24px' } }}
        >
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: '72px', lg: '82px' },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Brand / Logo */}
            <Link
              to="/"
              aria-label="Sensecure Home"
              style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}
            >
              <Box
                component="img"
                src={logo}
                alt="Sensecure Integrated Solutions Pvt. Ltd."
                sx={{
                  width: { xs: 150, sm: 180 },
                  height: { xs: 48, sm: 58 },
                  objectFit: 'contain',
                  objectPosition: 'left center',
                  display: 'block',
                  transition: 'transform 0.45s cubic-bezier(.22,.68,0,1), filter 0.45s ease',
                  '&:hover': {
                    transform: 'translateY(-2px) scale(1.025)',
                    filter: 'drop-shadow(0 5px 10px rgba(210,138,18,0.2))',
                  },
                }}
              />
            </Link>

            {/* Desktop Nav */}
            {!isMobile && (
              <Box component="nav" sx={{ display: 'flex', alignItems: 'center', gap: '8px', ml: 'auto' }}>
                {NAV_LINKS.map(({ label, to }) => (
                  <Box key={to} component={Link} to={to} sx={navLinkSx(to)}>
                    {label}
                  </Box>
                ))}

                <Button
                  component={Link}
                  to="/contact"
                  endIcon={<NorthEastIcon sx={{ fontSize: '13px !important' }} />}
                  sx={ctaButtonSx}
                >
                  Let's Talk
                </Button>
              </Box>
            )}

            {/* Mobile Hamburger */}
            {isMobile && (
              <IconButton
                edge="end"
                onClick={() => setDrawerOpen(prev => !prev)}
                aria-label="Toggle navigation"
                aria-expanded={drawerOpen}
                sx={{
                  color: COLORS.navText,
                  ml: 'auto',
                  '&:hover': { background: 'rgba(210,138,18,0.08)' },
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {mobileDrawer}
    </>
  );
}
