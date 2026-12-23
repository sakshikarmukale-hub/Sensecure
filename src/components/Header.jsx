import { useState } from 'react';
import { AppBar, Box, Button, Divider, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Close, Menu, NorthEast } from '@mui/icons-material';
import { Link, NavLink, useLocation } from 'react-router-dom';
import sensecureLogo from '../assets/sensecure-logo.png';

const navItems = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Projects', '/projects'], ['Products', '/products'],
];

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();
  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <AppBar
  position="sticky"
  elevation={2}
  className="site-header"
  sx={{
    top: 0,
    zIndex: 1200,

    // Permanent solid white background
    background: "#ffffff !important",
    backgroundColor: "#ffffff !important",
    backgroundImage: "none !important",

    opacity: 1,

    borderBottom: "1px solid #eeeeee",
    boxShadow: "0 2px 12px rgba(0,0,0,0.12)",

    backdropFilter: "none",
    WebkitBackdropFilter: "none",
  }}
>

      <Toolbar
  className="navbar header-toolbar"
  sx={{
    minHeight: {
      xs: "45px",
      md: "65px",
    },
  }}
>
        <Box component={Link} to="/" className="brand-lockup" aria-label="Sensecure home">
          <img src={sensecureLogo} alt="Sensecure Integrated Solutions Pvt. Ltd." />
        </Box>
        <Box sx={{ flex: 1 }} />
        {mobile ? (
          <IconButton aria-label="Open navigation" onClick={() => setDrawerOpen(true)} className="mobile-menu-button">
            <Menu />
          </IconButton>
        ) : (
          <Box component="nav" className="desktop-nav">
            {navItems.map(([label, path]) => (
              <Button key={path} component={NavLink} to={path} className={`nav-link ${isActive(path) ? 'active' : ''}`}>
                {label}
              </Button>
            ))}
            <Button
  component={Link}
  to="/contact"
  variant="contained"
  color="primary"
  className="btn btn-primary nav-contact"
  endIcon={<NorthEast fontSize="small" />}
  sx={{
    minWidth: "50px",
    minHeight: "38px",
    padding: "5px 10px",
    marginLeft: "6px",
    fontSize: "12px",
    fontWeight: 700,
    borderRadius: "5px",
  }}
>
  Let's Talk
</Button>
          </Box>
        )}
      </Toolbar>
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 290, p: 2 }} role="presentation">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <img src={sensecureLogo} alt="Sensecure" style={{ width: 155, height: 54, objectFit: 'contain' }} />
            <IconButton aria-label="Close navigation" onClick={() => setDrawerOpen(false)}><Close /></IconButton>
          </Box>
          <Divider />
          <List>
            {navItems.map(([label, path]) => (
              <ListItemButton key={path} component={Link} to={path} selected={isActive(path)} onClick={() => setDrawerOpen(false)}>
                <ListItemText primary={label} />
              </ListItemButton>
            ))}
          </List>
          <Button fullWidth variant="contained" component={Link} to="/contact" endIcon={<NorthEast />} onClick={() => setDrawerOpen(false)}>Let's Talk</Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
