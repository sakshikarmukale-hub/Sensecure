import { useMemo, useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { NorthEast } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import trafficIntersection from '../assets/traffic-intersection.webp';
import trafficSignalRoad from '../assets/traffic-signal-road.webp';
import commercialLedDisplay from '../assets/commercial-led-display.webp';
import boomBarrier from '../assets/boom-barrier.webp';
import publicAddressSpeakers from '../assets/public-address-speakers.webp';

const projects = [
  ['IT', 'MP Police', 2025],
  ['CAMC', 'CPWD Home Ministry', 2025],
  ['Surveillance', 'AIIMS', 2025],
  ['AMC', 'MP Police 11 City Project', 2025],
  ['AMC', 'Jabalpur Smart City', 2025],
  ['PA System', 'Gwalior Smart City', 2025],
  ['CAMC', 'MP Police, Bhopal', 2025],
  ['CAMC', 'CPWD Home Ministry', 2025],
  ['Traffic Signal+VMD', 'Jabalpur Smart City', 2025],
  ['Surveillance', 'Ayodhya Nagar Nigam', 2024],
  ['Surveillance+ITMS', "ANPR Project MP's 3 City", 2024],
  ['Traffic Signal+VMD', 'Morena Nagar Nigam', 2024],
  ['Bodyworn', 'AIIMS', 2024],
  ['Surveillance', 'IIT Delhi', 2024],
  ['Display', 'MP Radio Police Bhopal', 2023],
  ['Passive', 'Surveillance MP Police Bhopal', 2023],
  ['Display', 'MP Traffic Police (53 VMD)', 2023],
  ['Surveillance', 'Shahajahanpur Nagar Nigam', 2023],
  ['Surveillance', 'State Hanger Bhopal', 2020],
].map(([category, name, year], index) => ({ id: `${year}-${index}`, category, name, year }));

const filters = ['All', 'Surveillance', 'Display', 'Passive', 'Surveillance+ITMS', 'Traffic Signal+VMD', 'Bodyworn', 'IT', 'CAMC', 'AMC', 'PA System'];
const projectImages = {
  IT: trafficIntersection, Surveillance: trafficIntersection, Display: commercialLedDisplay,
  Passive: boomBarrier, 'Surveillance+ITMS': trafficSignalRoad, 'Traffic Signal+VMD': trafficSignalRoad,
  Bodyworn: publicAddressSpeakers, CAMC: trafficIntersection, AMC: boomBarrier, 'PA System': publicAddressSpeakers,
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const visibleProjects = useMemo(() => activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter), [activeFilter]);
  return <>
    <PageHero eyebrow="Our project portfolio" title="Proven track record" highlight="nationwide." description="Delivering mission-critical security and traffic infrastructure for India's leading government agencies." />
    <Box component="section" className="stat-strip"><Container maxWidth="lg" className="stats-grid">{[['100+', 'Projects Completed'], ['28', 'City Covered'], ['20+', 'Years Experience'], ['30+', 'Govt. Clients']].map(([value, label]) => <div className="stat-box" key={label}><strong>{value}</strong><span>{label}</span></div>)}</Container></Box>
    <Box component="section" className="section">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Project portfolio" title="Experience across" highlight="sectors" description="Filter the project list by scope category. Project names and years follow the portfolio shown on the Sensecure website." />
        <Box className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((filter) => <button key={filter} type="button" className={`filter-btn ${activeFilter === filter ? 'active' : ''}`} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>)}
        </Box>
        <Box className="projects-grid" aria-live="polite">
          {visibleProjects.map((project) => <article className="project-card" key={project.id} style={{ backgroundImage: `linear-gradient(90deg,rgba(10,20,28,.88),rgba(10,20,28,.12)),url(${projectImages[project.category] || trafficIntersection})` }}>
            <span className="scope">{project.category}</span>
            <Box><div className="project-year">{project.year}</div><Typography component="h3">{project.name}</Typography><Typography component="p">Project portfolio entry · {project.year}</Typography></Box>
          </article>)}
        </Box>
        <Typography className="project-count">Showing {visibleProjects.length} of {projects.length} portfolio entries</Typography>
      </Container>
    </Box>
    <Box component="section" className="cta-band"><Container maxWidth="lg" className="cta-inner"><Box><Typography component="h2">Ready to start your project?</Typography><Typography component="p">Join government agencies that trust Sensecure for mission-critical infrastructure.</Typography></Box><Button component={Link} to="/contact" variant="contained" color="inherit" endIcon={<NorthEast />}>Discuss Your Project</Button></Container></Box>
  </>;
}
