
import { useState } from 'react';

import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  useMediaQuery,
} from '@mui/material';

import { useTheme } from '@mui/material/styles';

import { Close, Menu, NorthEast } from '@mui/icons-material';

import { Link, NavLink, useLocation } from 'react-router-dom';

import sensecureLogo from '../assets/sensecure-logo.png';

const navItems = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['Products', '/products'],
];

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  const isActive = (path) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        zIndex: 1200,
        backgroundColor: '#ffffff',
        backgroundImage: 'none',
        opacity: 1,
        borderBottom: '1px solid #e9e2d6',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        backdropFilter: 'none',
        WebkitBackdropFilter: 'none',
        transition: 'box-shadow 0.35s ease',
      }}
    >
      {/* Header Toolbar */}
      <Toolbar
        disableGutters
        sx={{
          maxWidth: '1180px',
          width: '100%',
          mx: 'auto',
          px: {
            xs: 2.25,
            sm: 3,
            md: 3,
            lg: 0,
          },
          minHeight: {
            xs: '55px',
            md: '75px',
          },
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Logo */}
        <Box
          component={Link}
          to="/"
          aria-label="Sensecure home"
          sx={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            flexShrink: 0,

            '& img': {
              display: 'block',
              width: {
                xs: '150px',
                md: '180px',
              },
              height: {
                xs: '52px',
                md: '58px',
              },
              objectFit: 'contain',
              objectPosition: 'left center',
              transition: 'transform 0.35s ease, filter 0.35s ease',
            },

            '&:hover img': {
              transform: 'translateY(-2px) scale(1.025)',
              filter: 'drop-shadow(0 5px 10px rgba(210,138,18,0.13))',
            },
          }}
        >
          <img
            src={sensecureLogo}
            alt="Sensecure Integrated Solutions Pvt. Ltd."
          />
        </Box>

        {/* Spacer */}
        <Box sx={{ flex: 1 }} />

        {/* Desktop Navigation */}
        {!mobile && (
          <Box
            component="nav"
            aria-label="Main navigation"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            {navItems.map(([label, path]) => {
              const active = isActive(path);

              return (
                <Button
                  key={path}
                  component={NavLink}
                  to={path}
                  sx={{
                    position: 'relative',
                    minWidth: 0,
                    px: 1.5,
                    py: 1.5,
                    borderRadius: 0,
                    backgroundColor: 'transparent',
                    color: active ? '#b97808' : '#35414a',
                    fontSize: '13px',
                    fontWeight: 700,
                    textTransform: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.3s ease',

                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: '12px',
                      right: '12px',
                      bottom: '6px',
                      height: '2px',
                      backgroundColor: '#e2a126',
                      boxShadow: '0 0 10px rgba(226,161,38,0.3)',
                      transform: active ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left',
                      transition: 'transform 0.25s ease',
                    },

                    '&:hover': {
                      backgroundColor: 'transparent',
                      color: '#b97808',
                    },

                    '&:hover::after': {
                      transform: 'scaleX(1)',
                    },
                  }}
                >
                  {label}
                </Button>
              );
            })}

            {/* Let's Talk Button */}
            <Button
              component={Link}
              to="/contact"
              variant="contained"
              endIcon={<NorthEast fontSize="small" />}
              sx={{
                position: 'relative',
                overflow: 'hidden',
                ml: 1,
                minWidth: '100px',
                minHeight: '38px',
                px: 2.5,
                py: 1,
                borderRadius: '6px',
                backgroundColor: '#d28a12',
                color: '#151b20',
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.3px',
                textTransform: 'none',
                boxShadow: 'none',
                transition: 'all 0.3s ease',

                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
                  transform: 'translateX(-120%) skewX(-18deg)',
                  transition: 'transform 0.7s ease',
                },

                '&:hover': {
                  backgroundColor: '#b97808',
                  color: '#fff',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 25px rgba(210,138,18,0.2)',
                },

                '&:hover::before': {
                  transform: 'translateX(120%) skewX(-18deg)',
                },

                '&:active': {
                  transform: 'translateY(-1px) scale(0.985)',
                },
              }}
            >
              Let's Talk
            </Button>
          </Box>
        )}

        {/* Mobile Menu Button */}
        {mobile && (
          <IconButton
            aria-label="Open navigation"
            onClick={() => setDrawerOpen(true)}
            sx={{
              color: '#202a32',
              width: '42px',
              height: '42px',
              borderRadius: '8px',
              transition: 'all 0.25s ease',

              '&:hover': {
                backgroundColor: '#fbf0d8',
                color: '#b97808',
              },
            }}
          >
            <Menu />
          </IconButton>
        )}
      </Toolbar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={closeDrawer}
        PaperProps={{
          sx: {
            width: {
              xs: '280px',
              sm: '320px',
            },
            backgroundColor: '#fffefa',
            color: '#202a32',
            boxSizing: 'border-box',
          },
        }}
      >
        <Box
          role="presentation"
          sx={{
            width: '100%',
            p: 2.5,
          }}
        >
          {/* Drawer Header */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2,
            }}
          >
            <Box
              component={Link}
              to="/"
              onClick={closeDrawer}
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <Box
                component="img"
                src={sensecureLogo}
                alt="Sensecure"
                sx={{
                  width: '155px',
                  height: '54px',
                  objectFit: 'contain',
                }}
              />
            </Box>

            <IconButton
              aria-label="Close navigation"
              onClick={closeDrawer}
              sx={{
                color: '#35414a',

                '&:hover': {
                  backgroundColor: '#fbf0d8',
                  color: '#b97808',
                },
              }}
            >
              <Close />
            </IconButton>
          </Box>

          <Divider
            sx={{
              borderColor: '#e8e2d7',
            }}
          />

          {/* Drawer Navigation Items */}
          <List
            sx={{
              py: 2,
            }}
          >
            {navItems.map(([label, path]) => {
              const active = isActive(path);

              return (
                <ListItemButton
                  key={path}
                  component={Link}
                  to={path}
                  selected={active}
                  onClick={closeDrawer}
                  sx={{
                    borderRadius: '8px',
                    mb: 0.5,
                    color: active ? '#b97808' : '#35414a',
                    transition: 'all 0.25s ease',

                    '&.Mui-selected': {
                      backgroundColor: '#fbf0d8',
                      color: '#a96e08',
                      fontWeight: 800,
                    },

                    '&.Mui-selected:hover': {
                      backgroundColor: '#f8e6bd',
                    },

                    '&:hover': {
                      backgroundColor: '#fbf0d8',
                      color: '#b97808',
                      transform: 'translateX(3px)',
                    },
                  }}
                >
                  <ListItemText
                    primary={label}
                    primaryTypographyProps={{
                      fontSize: '13px',
                      fontWeight: active ? 800 : 600,
                    }}
                  />
                </ListItemButton>
              );
            })}
          </List>

          {/* Drawer Contact Button */}
          <Button
            fullWidth
            variant="contained"
            component={Link}
            to="/contact"
            endIcon={<NorthEast />}
            onClick={closeDrawer}
            sx={{
              mt: 1,
              py: 1.4,
              borderRadius: '7px',
              backgroundColor: '#d28a12',
              color: '#151b20',
              fontSize: '12px',
              fontWeight: 800,
              textTransform: 'none',
              boxShadow: 'none',
              transition: 'all 0.3s ease',

              '&:hover': {
                backgroundColor: '#b97808',
                color: '#fff',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 18px rgba(210,138,18,0.2)',
              },
            }}
          >
            Let's Talk
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
