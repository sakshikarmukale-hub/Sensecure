import { Box, Button, Container, Typography } from '@mui/material';
import { CheckCircle, NorthEast } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import trafficIntersection from '../assets/traffic-intersection.webp';
import trafficSignalRoad from '../assets/traffic-signal-road.webp';
import commercialLedDisplay from '../assets/commercial-led-display.webp';
import boomBarrier from '../assets/boom-barrier.webp';
import publicAddressSpeakers from '../assets/public-address-speakers.webp';

const products = [
  { id: 'traffic-signals', number: '01', title: 'Traffic Signal Systems', image: trafficSignalRoad, text: 'Advanced LED traffic signal lights with smart controllers and wireless connectivity for efficient traffic management across urban and rural intersections.', specs: ['LED Technology', 'Smart Controllers', 'Wireless Connectivity', 'Weather Resistant', 'Low Power Consumption', 'Remote Monitoring'] },
  { id: 'boom-barriers', number: '02', title: 'Boom Barriers', image: boomBarrier, text: 'Automatic boom barriers with magnetic locks, remote control, and seamless integration with access control systems for parking lots and toll plazas.', specs: ['Magnetic Locks', 'Remote Control', 'Access Integration', 'Heavy Duty Motors', 'Loop Detector Support', 'Anti-Tamper Design'] },
  { id: 'displays', number: '03', title: 'Commercial Displays', image: commercialLedDisplay, text: 'High-brightness LED displays and variable message signs for traffic information, highway guidance, and commercial advertising applications.', specs: ['High Brightness', 'Variable Messages', 'Remote Management', 'Energy Efficient', 'IP65 Rating', 'Day/Night Auto-Adjust'] },
  { id: 'pa-system', number: '04', title: 'Public Address System', image: publicAddressSpeakers, text: 'High-power outdoor PA systems with horn speakers, amplifiers, and central controllers for emergency announcements, public events, and traffic management zones.', specs: ['High Power Output', 'Weather Proof Speakers', 'Central Controller', 'Emergency Alerts', 'Multi-Zone Coverage', 'Remote Operation'] },
  { id: 'outdoor-enclosure', number: '05', title: 'Outdoor Enclosure (ODC)', image: trafficIntersection, text: 'Heavy duty IP65-rated outdoor enclosures (SSE-J Series) with shadow roof, thermal management fans, and pre-wired AC/DC circuits for protecting field equipment in harsh environments.', specs: ['IP65 Rated', 'Shadow Roof', 'Thermal Management', 'Pre-wired AC/DC', 'Customizable Sizes', 'RAL 7035 Powder Coat'] },
  { id: 'traffic-blinkers', number: '06', title: 'Traffic Light Blinkers', image: trafficSignalRoad, text: 'Solar-powered LED traffic blinkers for road safety with ultra-bright water-clear LEDs, molded polycarbonate body, and IP65 protection — visible up to 600 metres even in bad weather.', specs: ['Solar Powered', 'Ultra Bright LEDs', 'IP65 Rated', '600m Visibility', 'Red/Amber/Green', 'Weather Resistant'] },
  { id: 'indoor-display-smd', number: '07', title: 'Indoor Display SMD Technology', image: commercialLedDisplay, text: 'High-definition indoor LED video wall panels with ultra-fine pixel pitch, wide viewing angle, and seamless tiling for control rooms, retail, events, and command centers.', specs: ['Ultra-Fine Pixel Pitch', 'Seamless Tiling', 'Wide Viewing Angle', 'High Brightness', 'Front Service', 'SENSECURE Controller'] },
  { id: 'indoor-display-cob', number: '08', title: 'Indoor Display COB Technology (Latest)', image: commercialLedDisplay, text: 'SSE-P Series premium fine pixel pitch LED display built on advanced COB (Chip-on-Board) technology — HDR10 visuals, >18,000:1 contrast and seamless, impact-resistant surface. Available in P0.93, P1.25, P1.56 and P1.87 mm.', specs: ['Flip Chip COB Technology', 'HDR10 / HDR10+', '>3840 Hz Refresh Rate', '>18,000:1 Contrast', 'Anti-Glare & Impact-Resistant', '100,000 Hours Life'] },
  { id: 'console-controller', number: '09', title: 'Console / Controller (M-30)', image: publicAddressSpeakers, text: 'Network Paging Console Phone M-30 — a TCP/IP, SIP, UDP-based high-fidelity audio intercom and paging microphone with a 7-inch touch screen for intercom, zone paging, and control operations.', specs: ['7-inch Touch Screen', 'SIP / TCP/IP Protocol', 'Full Duplex Audio', 'Zone Paging', '1000-entry Phonebook', 'Made in India'] },
  { id: 'indoor-led-standy', number: '10', title: 'Indoor LED Display & Standy', image: commercialLedDisplay, text: 'Ultra-slim floor-standing indoor LED displays with a sleek metal standy base — ideal for retail, hospitality, corporate lobbies, and public spaces. Available in 32", 43", 55", and 65" sizes.', specs: ['Ultra-Slim Bezel Design', 'Floor-Standing Metal Standy', 'Full HD / 4K Resolution', 'High Brightness Panel', 'Wide Viewing Angle 178°', 'Remote Content Management'] },
  { id: 'indoor-racks', number: '11', title: 'Indoor Racks', image: trafficIntersection, text: 'Indoor server and network rack enclosures available in wall-mount and floor-mount variants. Built from cold-rolled / galvanized steel with powder-coated finish, fans for heat dissipation, PDU with surge protection, and PVC cable management.', specs: ['19-inch Standard Width', 'Wall & Floor Mount Variants', 'Powder-Coated CRCA Steel', 'Fan for Heat Dissipation', 'PDU with Surge Protection', 'PVC Cable Manager'] },
  { id: 'ir-led-illuminator', number: '12', title: 'IR LED Illuminator', image: trafficIntersection, badge: 'New', text: 'High-performance 850 nm infrared lighting designed to enhance night-time imaging for CCTV and ANPR applications. The illuminator uses 40 high-power IR LEDs with automatic day/night operation and a rugged IP66-rated housing for indoor and outdoor use.', specs: ['Up to 280 m IR distance', '40 × 1 W high-power IR LEDs', '850 nm wavelength', '46 W power consumption', 'IP66 weatherproof protection', 'Automatic CDS day/night switch', 'AC 110–220 V, 50/60 Hz', 'Aluminium die-cast housing'], models: [['SSE-IR-46-850-15', '15°', '280 m'], ['SSE-IR-46-850-30', '30°', '200 m'], ['SSE-IR-46-850-45', '45°', '120 m'], ['SSE-IR-46-850-60', '60°', '100 m']] },
];

export default function Products() {
  return <>
    <PageHero eyebrow="Our products" title="Complete infrastructure" highlight="solutions." description="Government-approved, ISO-certified traffic management solutions manufactured in India." />
    <Box component="section" className="section">
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Product portfolio" title="Engineered for" highlight="real-world operations" description="Explore the product range and specifications included in the Sensecure product portfolio." />
        {products.map((product, index) => <Box component="article" id={product.id} className={`product-row product-layout ${index % 2 ? 'product-reverse' : ''}`} key={product.id}>
          <div className="product-image-wrap"><img src={product.image} alt={product.title} loading={index > 2 ? 'lazy' : 'eager'} /></div>
          <div className="product-copy">
            <div className="section-kicker">Product {product.number} {product.badge ? `· ${product.badge}` : ''}</div>
            <Typography component="h2">{product.title}</Typography>
            <Typography component="p">{product.text}</Typography>
            <div className="spec-grid">{product.specs.map((spec) => <div className="spec" key={spec}><CheckCircle fontSize="small" />{spec}</div>)}</div>
            {product.models && <div className="ir-model-table-wrap">
              <Typography component="h3">Available model variants</Typography>
              <div className="table-scroll"><table className="ir-model-table"><thead><tr><th>Model No.</th><th>Beam Angle</th><th>IR Distance (850 nm)</th></tr></thead><tbody>{product.models.map((model) => <tr key={model[0]}>{model.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>
            </div>}
            <Button component={Link} to={`/contact?product=${encodeURIComponent(product.title)}#contact-form`} variant="contained" endIcon={<NorthEast />}>Enquire about this product</Button>
          </div>
        </Box>)}
      </Container>
    </Box>
    <Box component="section" className="cta-band"><Container maxWidth="lg" className="cta-inner"><Box><Typography component="h2">Looking for a product specification?</Typography><Typography component="p">Contact our team for product details, quotations and technical support.</Typography></Box><Button component={Link} to="/contact" variant="contained" color="inherit" endIcon={<NorthEast />}>Request Product Enquiry</Button></Container></Box>
  </>;
}
