import { Box, Button, Chip, Container, Typography } from '@mui/material';
import { CheckCircle, NorthEast, Verified } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const expertise = ['Traffic signal manufacturing', 'Boom barrier systems', 'LED display solutions', 'Project installation', 'Maintenance services', 'Technical support'];
const clients = ['AIIMS', 'CPWD', 'Raipur Smart City', 'Ratlam Nagar Nigam', 'Ayodhya Nagar Nigam', 'Mathura Nagar Nigam', 'Firozabad Nagar Nigam', 'Bhopal Traffic Police', 'Jabalpur Smart City', 'Jabalpur Traffic Police', 'Bhopal Smart City', 'Gwalior Smart City', 'Gwalior Traffic Police', 'Ujjain Smart City', 'Ujjain Traffic Police', 'Morena Municipal Corporation'];
const certifications = [
  ['CMMI Maturity Level 3', 'Process Improvement Standard'],
  ['ISO 14001:2015', 'Environmental Management System'],
  ['ISO 9001:2015', 'Quality Management System'],
  ['ISO 45001:2018', 'Occupational Health & Safety'],
  ['ISO 20000:2011', 'IT Service Management'],
  ['ISO 27001:2018', 'Information Security Management'],
];

export default function About() {
  return <>
    <PageHero eyebrow="About Sensecure" title="Engineering safer" highlight="connected infrastructure." description="Building dependable traffic and security infrastructure for public spaces and government organizations across India." />
    <Box component="section" className="section">
      <Container maxWidth="lg">
        <Box className="feature-layout about-layout">
          <Box className="feature-visual"><img className="feature-image" src="/assets/traffic-intersection.webp" alt="Traffic infrastructure at an urban intersection" /><div className="floating-note"><strong>Since 2001</strong>Building experience</div></Box>
          <Box className="feature-copy">
            <div className="section-kicker">Who we are</div>
            <Typography component="h2">Pioneering Traffic Infrastructure Since <span className="text-teal">2001</span></Typography>
            <Typography component="p">Sensecure Integrated Solutions Pvt. Ltd. designs, manufactures and supplies traffic management systems for government projects across India. The company’s work spans traffic signals, access-control systems, LED display solutions and supporting project services.</Typography>
            <Typography component="p">The company describes its presence across 28 states, supported by three manufacturing units and a team of more than 60 experts.</Typography>
            <Button component={Link} to="/contact" variant="contained" endIcon={<NorthEast />}>Talk to our team</Button>
          </Box>
        </Box>
      </Container>
    </Box>
    <Box component="section" className="stat-strip">
      <Container maxWidth="lg" className="stats-grid">
        {[['3', 'Manufacturing Units'], ['60+', 'Expert Team'], ['6+', 'Certifications'], ['28', 'States Covered']].map(([value, label]) => <div className="stat-box" key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </Container>
    </Box>
    <Box component="section" className="section section-soft">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Our expertise" title="Solutions built around" highlight="real-world operations" description="From equipment manufacturing to project support, Sensecure’s stated areas of expertise cover the full infrastructure lifecycle." />
        <Box className="expertise-grid">
          {expertise.map((item) => <div className="cert-card" key={item}><span className="cert-check"><CheckCircle /></span><Box><b>{item}</b><small>Part of Sensecure’s infrastructure capabilities</small></Box></div>)}
        </Box>
      </Container>
    </Box>
    <Box component="section" className="section">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Certifications & standards" title="Quality" highlight="assured" description="The company lists the following process, quality, safety, environmental and information-management credentials." />
        <Box className="cert-grid">
          {certifications.map(([name, detail]) => <div className="cert-card" key={name}><span className="cert-check"><Verified /></span><Box><b>{name}</b><small>{detail}</small><Chip size="small" label="Certified" className="cert-badge" /></Box></div>)}
        </Box>
      </Container>
    </Box>
    <Box component="section" className="section section-soft">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Trusted by government" title="Our esteemed" highlight="clients" description="Organizations named in the company’s client portfolio." />
        <Box className="client-grid">
          {clients.map((client) => <div className="client-pill" key={client}>{client}</div>)}
        </Box>
      </Container>
    </Box>
    <Box component="section" className="cta-band"><Container maxWidth="lg" className="cta-inner"><Box><Typography component="h2">Build your next project with Sensecure.</Typography><Typography component="p">Connect with the team for product information, quotations and technical support.</Typography></Box><Button component={Link} to="/contact" variant="contained" color="inherit" endIcon={<NorthEast />}>Contact Us</Button></Container></Box>
  </>;
}
