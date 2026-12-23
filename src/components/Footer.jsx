import { Box, Container, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
import { EmailOutlined, LocationOnOutlined, PhoneOutlined, WhatsApp } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import sensecureLogo from '../assets/sensecure-logo.png';

const products = [
  ['Traffic Signal Systems', '/products#traffic-signals'],
  ['Boom Barriers', '/products#boom-barriers'],
  ['Commercial Displays', '/products#displays'],
  ['Public Address System', '/products#pa-system'],
];

export default function Footer() {
  return (
    <Box component="footer" className="site-footer">
      <Container maxWidth="lg">
        <Grid container spacing={4} className="footer-main">
          <Grid item xs={12} md={4}>
            <Link to="/" className="footer-brand"><img src={sensecureLogo} alt="Sensecure logo" /></Link>
            <Typography className="footer-about">Premier manufacturer and supplier of traffic infrastructure solutions for government projects across India since 2001.</Typography>
            <Stack direction="row" spacing={1} className="footer-social">
              <a href="mailto:info@sensecure.in" aria-label="Email"><EmailOutlined fontSize="small" /></a>
              <a href="tel:07554244139" aria-label="Call"><PhoneOutlined fontSize="small" /></a>
              <a href="https://wa.me/918178119860" target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsApp fontSize="small" /></a>
            </Stack>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography component="h6">Explore</Typography>
            {[['About us', '/about'], ['Services', '/services'], ['Projects', '/projects'], ['Contact', '/contact']].map(([label, path]) => <MuiLink component={Link} to={path} key={path}>{label}</MuiLink>)}
          </Grid>
          <Grid item xs={6} md={3}>
            <Typography component="h6">Products</Typography>
            {products.map(([label, path]) => <MuiLink component={Link} to={path} key={path}>{label}</MuiLink>)}
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography component="h6">Contact</Typography>
            <p><PhoneOutlined fontSize="small" /> <a href="tel:07554244139">0755 424 4139</a></p>
            <p><EmailOutlined fontSize="small" /> <a href="mailto:info@sensecure.in">info@sensecure.in</a></p>
            <p><LocationOnOutlined fontSize="small" /> Arera Colony, Madhya Pradesh 462016, India</p>
          </Grid>
        </Grid>
        <Box className="footer-bottom">
          <span>© {new Date().getFullYear()} Sensecure Integrated Solutions Pvt. Ltd. All rights reserved.</span>
          <span className="footer-cert">ISO 9001:2015 Certified</span>
        </Box>
      </Container>
    </Box>
  );
}
