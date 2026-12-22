import { Box, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function PageHero({ eyebrow, title, highlight, description }) {
  return (
    <Box className="page-hero">
      <Container maxWidth="lg">
        <span className="eyebrow">{eyebrow}</span>
        <Typography component="h1">{title} <span>{highlight}</span></Typography>
        <Typography component="p">{description}</Typography>
        <Box className="breadcrumb-line"><Link to="/">Home</Link><span>/</span><span>{eyebrow}</span></Box>
      </Container>
    </Box>
  );
}
