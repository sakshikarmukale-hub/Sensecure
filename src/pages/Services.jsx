import { Box, Button, Container, Typography } from '@mui/material';
import { BuildCircle, Campaign, Engineering, Factory, HeadsetMic, Lan, NorthEast, SettingsSuggest, VerifiedUser } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const services = [
  { icon: <Factory />, title: 'Infrastructure manufacturing', text: 'Design and manufacture traffic signal equipment, boom barriers, LED displays and public-address solutions for operational environments.' },
  { icon: <Engineering />, title: 'Project installation', text: 'On-site installation and deployment support for traffic and security infrastructure projects.' },
  { icon: <BuildCircle />, title: 'Maintenance services', text: 'Maintenance support for deployed infrastructure to help keep systems reliable and operational.' },
  { icon: <HeadsetMic />, title: 'Technical support', text: 'Technical assistance for products and integrated infrastructure systems.' },
  { icon: <Lan />, title: 'System integration', text: 'Integration of traffic-management equipment with controllers, connectivity and access-control systems.' },
  { icon: <Campaign />, title: 'Public information systems', text: 'Public-address and digital-display solutions for announcements, traffic information and public communication.' },
  { icon: <SettingsSuggest />, title: 'Solution consultation', text: 'Product and solution discussions for government, municipal and infrastructure project requirements.' },
  { icon: <VerifiedUser />, title: 'Standards-focused delivery', text: 'A focus on quality, safety and management standards supported by the certifications listed by the company.' },
];

export default function Services() {
  return <>
    <PageHero eyebrow="Our services" title="From equipment to" highlight="on-ground support." description="Traffic and security infrastructure capabilities covering manufacturing, installation, maintenance and technical support." />
    <Box component="section" className="section">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="What we do" title="End-to-end infrastructure" highlight="capabilities" description="Services are organized around the product and project capabilities described by Sensecure." />
        <Box className="services-grid">
          {services.map((service) => <div className="service-card" key={service.title}><div className="service-icon">{service.icon}</div><Typography component="h3">{service.title}</Typography><Typography component="p">{service.text}</Typography></div>)}
        </Box>
      </Container>
    </Box>
    <Box component="section" className="section section-soft">
      <Container maxWidth="lg">
        <Box className="feature-layout">
          <Box className="feature-visual"><img className="feature-image" src="/assets/traffic-signal-road.webp" alt="Traffic signal infrastructure on an urban road" /></Box>
          <Box className="feature-copy"><div className="section-kicker">Project support</div><Typography component="h2">Reliable systems for <span className="text-teal">public infrastructure</span></Typography><Typography component="p">Sensecure’s portfolio includes traffic signals, boom barriers, commercial displays, public-address systems and related equipment. Its website also lists project installation, maintenance and technical support among its areas of expertise.</Typography><Button component={Link} to="/projects" variant="contained" endIcon={<NorthEast />}>Explore Projects</Button></Box>
        </Box>
      </Container>
    </Box>
    <Box component="section" className="cta-band"><Container maxWidth="lg" className="cta-inner"><Box><Typography component="h2">Need support for an infrastructure project?</Typography><Typography component="p">Discuss requirements and technical details with the Sensecure team.</Typography></Box><Button component={Link} to="/contact" variant="contained" color="inherit" endIcon={<NorthEast />}>Let's Talk</Button></Container></Box>
  </>;
}
