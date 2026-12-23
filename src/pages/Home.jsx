import { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, CardMedia, Container, IconButton, Typography } from '@mui/material';
import { ArrowBack, ArrowForward, CheckCircle, NorthEast } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import trafficIntersection from '../assets/traffic-intersection.webp';
import trafficSignalRoad from '../assets/traffic-signal-road.webp';
import commercialLedDisplay from '../assets/commercial-led-display.webp';
import boomBarrier from '../assets/boom-barrier.webp';
import publicAddressSpeakers from '../assets/public-address-speakers.webp';

const slides = [
  { image: trafficIntersection, title: <>Advanced Traffic<br /><span>Infrastructure Solutions</span></>, alt: 'Urban traffic intersection' },
  { image: trafficSignalRoad, title: <>Smarter Roads.<br /><span>Safer Journeys.</span></>, alt: 'Traffic signal system on a city road' },
  { image: commercialLedDisplay, title: <>Connected Information.<br /><span>Clear Communication.</span></>, alt: 'Large commercial LED display' },
];

const products = [
  { category: 'Traffic management', title: 'Traffic Signal Systems', text: 'Advanced LED traffic signal lights with smart controllers and wireless connectivity for efficient traffic management.', image: trafficSignalRoad, target: '#traffic-signals' },
  { category: 'Access control', title: 'Boom Barriers', text: 'Automatic boom barriers with magnetic locks, remote control and access-control integration.', image: boomBarrier, target: '#boom-barriers' },
  { category: 'Digital display', title: 'Commercial Displays', text: 'High-brightness LED displays and variable message signs for traffic information and advertising.', image: commercialLedDisplay, target: '#displays' },
];

function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const move = (direction) => setActive((current) => (current + direction + slides.length) % slides.length);
  return (
    <Box className="hero-home" aria-label="Sensecure featured solutions">
      {slides.map((slide, index) => <div key={slide.image} className="hero-bg" aria-hidden="true" style={{ backgroundImage: `url(${slide.image})`, opacity: active === index ? 1 : 0 }} />)}
      <Container maxWidth="lg" className="hero-content">
        <div className="eyebrow">Sensecure Integrated Solutions Pvt. Ltd.</div>
        <Typography component="h1">{slides[active].title}</Typography>
        <Typography component="p">Premier manufacturer and supplier of Traffic signal systems, PA System, Boom barriers, and commercial displays for government projects across India.</Typography>
        <Box className="hero-actions">
          <Button
  component={Link}
  to="/products"
  variant="contained"
  color="primary"
  endIcon={<NorthEast />}
  sx={{
    transition: "transform 0.3s ease",
    "&:hover": {
      transform: "translateY(-5px)",
    },
  }}
>
  View Products
</Button>

<Button
  component={Link}
  to="/contact"
  variant="outlined"
  className="btn-outline-light"
  sx={{
    transition: "transform 0.3s ease",
    "&:hover": {
      transform: "translateY(-5px)",
    },
  }}
>
  Discuss Your Project
</Button>
        </Box>
        <Box className="hero-stats">
          {[['20+', 'Years Experience'], ['ISO', 'Certified'], ['100+', 'Projects Completed']].map(([number, label]) => <div className="hero-stat" key={label}><strong>{number}</strong><span>{label}</span></div>)}
        </Box>
      </Container>
      <div className="hero-controls">
        <IconButton aria-label="Previous banner" onClick={() => move(-1)}><ArrowBack /></IconButton>
        <IconButton aria-label="Next banner" onClick={() => move(1)}><ArrowForward /></IconButton>
      </div>
      <div className="hero-progress" key={active} />
      <span className="sr-only" aria-live="polite">{slides[active].alt}</span>
    </Box>
  );
}

function Counter({ value, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const currentValue = Math.floor(progress * value);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    const animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [value, duration]);

  return (
    <strong>
      {count}{suffix}
    </strong>
  );
}

export default function Home() {
  return <>
    <Hero />
    <Box component="section" className="section">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Our product range" title="Comprehensive Traffic" highlight="Infrastructure" description="Designed and manufactured to meet Indian government standards and international quality requirements." />
        <Box className="card-grid">
          {products.map((product) => <Card key={product.title} className="info-card">
            <CardMedia component="img" image={product.image} alt={product.title} />
            <CardContent className="info-card-body">
              <span className="tag">{product.category}</span>
              <Typography component="h3">{product.title}</Typography>
              <Typography component="p">{product.text}</Typography>
              <Link className="card-link" to={`/products${product.target}`}>Learn more <ArrowForward fontSize="inherit" /></Link>
            </CardContent>
          </Card>)}
        </Box>
        <Box className="center-action"><Button component={Link} to="/products" variant="contained" endIcon={<NorthEast />}>Explore All Products</Button></Box>
      </Container>
    </Box>

    <Box component="section" className="section section-soft">
      <Container maxWidth="lg">
        <Box className="feature-layout">
          <Box className="feature-visual">
            <img className="feature-image" src={trafficIntersection} alt="Traffic infrastructure installation" />
            <div className="floating-note"><strong>24/7</strong>Support</div>
          </Box>
          <Box className="feature-copy">
            <div className="section-kicker">About Sensecure</div>
            <Typography component="h2">Pioneering Traffic Infrastructure Since <span className="text-teal">2001</span></Typography>
            <Typography component="p">Sensecure Integrated Solutions Pvt. Ltd. has been at the forefront of traffic infrastructure development in India for over 20 years. We specialize in designing, manufacturing, and supplying high-quality traffic management systems for government projects across the nation.</Typography>
            <ul className="check-list">
              {['Traffic signal manufacturing', 'Boom barrier systems', 'LED display solutions', 'Project installation, maintenance and technical support'].map((item) => <li key={item}><CheckCircle fontSize="small" />{item}</li>)}
            </ul>
            <Button component={Link} to="/about" variant="contained" endIcon={<NorthEast />}>Discover Our Company</Button>
          </Box>
        </Box>
      </Container>
    </Box>

    <Box component="section" className="stat-strip">
  <Container maxWidth="lg" className="stats-grid">
    {[
      [3, '', 'Manufacturing Units'],
      [60, '+', 'Expert Team'],
      [6, '+', 'Certifications'],
      [28, '', 'States Covered'],
    ].map(([value, suffix, label]) => (
      <div className="stat-box" key={label}>
        <Counter value={value} suffix={suffix} />
        <span>{label}</span>
      </div>
    ))}
  </Container>
</Box>

    <Box component="section" className="section">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Our track record" title="Trusted for" highlight="mission-critical projects" description="Delivering security and traffic infrastructure for government organizations across India." />
        <Box className="track-record-layout">
          <img src={publicAddressSpeakers} alt="Public address system" />
          <Box className="track-record-copy">
            <div className="display-4 fw-bold text-teal">100+</div>
            <Typography component="h3">Projects Completed</Typography>
            <Typography component="p">Our portfolio includes projects for MP Police, CPWD Home Ministry, AIIMS, Smart City organizations, traffic police and municipal corporations.</Typography>
            <Button component={Link} to="/projects" variant="contained" endIcon={<NorthEast />}>View Projects</Button>
          </Box>
        </Box>
      </Container>
    </Box>

    <Box component="section" className="cta-band">
      <Container maxWidth="lg" className="cta-inner">
        <Box><Typography component="h2">Ready to start your project?</Typography><Typography component="p">Talk to our team about traffic infrastructure, displays and integrated systems.</Typography></Box>
        <Button component={Link} to="/contact" variant="contained" color="inherit" endIcon={<NorthEast />}>Discuss Your Project</Button>
      </Container>
    </Box>
  </>;
}
