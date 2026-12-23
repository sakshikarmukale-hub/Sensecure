import { Box, Button, Container, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import EastIcon from '@mui/icons-material/East';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { Reveal } from '../components/ScrollEffects.jsx';

/* ── Local image imports ── */
import imgTrafficSignal from '../assets/traffic-signal-road.webp';
import imgBoomBarrier from '../assets/boom-barrier.webp';
import imgDisplay from '../assets/commercial-led-display.webp';
import imgPASpeakers from '../assets/public-address-speakers.webp';
import imgOutdoorEnc from '../assets/indoor-racks.jpg';
import imgBlinker from '../assets/traffic-blinker.jpg';
import imgIndoorSMD from '../assets/indoor-display-smd.jpg';
import imgIndoorCOB from '../assets/indoor-display-smd.jpg';
import imgPagingConsole from '../assets/paging-console.jpg';
import imgIndoorStandy from '../assets/indoor-led-standy.jpg';
import imgIndoorRacks from '../assets/indoor-racks.jpg';
import imgIRIlluminator from '../assets/ir-led-illuminator.jpg';

/* ── Theme tokens ── */
const C = {
  pageBg: '#fbfaf6', ink: '#202a32', muted: '#68727a', amber: '#b97809',
  amberDark: '#a96e08', amberLight: '#fbf0d8', amberTag: '#996309',
  line: '#e8e2d7', specIcon: '#d99b25',
  ctaBg: 'linear-gradient(115deg,#111a22,#1c2933)',
  shadow: '0 20px 55px rgba(20,27,32,.11)',
};

const BODY = '"DM Sans", sans-serif';
const HEAD = '"Manrope", sans-serif';

/* ── All 12 products ── */
const products = [
  {
    id: 'traffic-signals', number: '01', title: 'Traffic Signal Systems', image: imgTrafficSignal,
    text: 'Advanced LED traffic signal lights with smart controllers and wireless connectivity for efficient traffic management across urban and rural intersections.',
    specs: ['LED Technology', 'Smart Controllers', 'Wireless Connectivity', 'Weather Resistant', 'Low Power Consumption', 'Remote Monitoring'],
  },
  {
    id: 'boom-barriers', number: '02', title: 'Boom Barriers', image: imgBoomBarrier,
    text: 'Automatic boom barriers with magnetic locks, remote control, and seamless integration with access control systems for parking lots and toll plazas.',
    specs: ['Magnetic Locks', 'Remote Control', 'Access Integration', 'Heavy Duty Motors', 'Loop Detector Support', 'Anti-Tamper Design'],
  },
  {
    id: 'displays', number: '03', title: 'Commercial Displays', image: imgDisplay,
    text: 'High-brightness LED displays and variable message signs for traffic information, highway guidance, and commercial advertising applications.',
    specs: ['High Brightness', 'Variable Messages', 'Remote Management', 'Energy Efficient', 'IP65 Rating', 'Day/Night Auto-Adjust'],
  },
  {
    id: 'pa-system', number: '04', title: 'Public Address System', image: imgPASpeakers,
    text: 'High-power outdoor PA systems with horn speakers, amplifiers, and central controllers for emergency announcements, public events, and traffic management zones.',
    specs: ['High Power Output', 'Weather Proof Speakers', 'Central Controller', 'Emergency Alerts', 'Multi-Zone Coverage', 'Remote Operation'],
  },
  {
    id: 'outdoor-enclosure', number: '05', title: 'Outdoor Enclosure (ODC)', image: imgOutdoorEnc,
    text: 'Heavy duty IP65-rated outdoor enclosures (SSE-J Series) with shadow roof, thermal management fans, and pre-wired AC/DC circuits for protecting field equipment in harsh environments.',
    specs: ['IP65 Rated', 'Shadow Roof', 'Thermal Management', 'Pre-wired AC/DC', 'Customizable Sizes', 'RAL 7035 Powder Coat'],
  },
  {
    id: 'traffic-blinkers', number: '06', title: 'Traffic Light Blinkers', image: imgBlinker,
    text: 'Solar-powered LED traffic blinkers for road safety with ultra-bright water-clear LEDs, molded polycarbonate body, and IP65 protection — visible up to 600 metres even in bad weather.',
    specs: ['Solar Powered', 'Ultra Bright LEDs', 'IP65 Rated', '600m Visibility', 'Red/Amber/Green', 'Weather Resistant'],
  },
  {
    id: 'indoor-smd', number: '07', title: 'Indoor Display SMD Technology', image: imgIndoorSMD,
    text: 'High-definition indoor LED video wall panels with ultra-fine pixel pitch, wide viewing angle, and seamless tiling for control rooms, retail, events, and command centers.',
    specs: ['Ultra-Fine Pixel Pitch', 'Seamless Tiling', 'Wide Viewing Angle', 'High Brightness', 'Front Service', 'SENSECURE Controller'],
  },
  {
    id: 'indoor-cob', number: '08', title: 'Indoor Display COB Technology (Latest)', image: imgIndoorCOB,
    text: 'SSE-P Series premium fine pixel pitch LED display built on advanced COB (Chip-on-Board) technology — HDR10 visuals, >18,000:1 contrast and seamless, impact-resistant surface. Available in P0.93, P1.25, P1.56 and P1.87 mm.',
    specs: ['Flip Chip COB Technology', 'HDR10 / HDR10+', '>3840 Hz Refresh Rate', '>18,000:1 Contrast', 'Anti-Glare & Impact-Resistant', '100,000 Hours Life'],
  },
  {
    id: 'console-controller', number: '09', title: 'Console / Controller (M-30)', image: imgPagingConsole,
    text: 'Network Paging Console Phone M-30 — a TCP/IP, SIP, UDP-based high-fidelity audio intercom and paging microphone with a 7-inch touch screen for intercom, zone paging, and control operations.',
    specs: ['7-inch Touch Screen', 'SIP / TCP/IP Protocol', 'Full Duplex Audio', 'Zone Paging', '1000-entry Phonebook', 'Made in India'],
  },
  {
    id: 'indoor-standy', number: '10', title: 'Indoor LED Display & Standy', image: imgIndoorStandy,
    text: 'Ultra-slim floor-standing indoor LED displays with a sleek metal standy base — ideal for retail, hospitality, corporate lobbies, and public spaces. Available in 32", 43", 55", and 65" sizes.',
    specs: ['Ultra-Slim Bezel Design', 'Floor-Standing Metal Standy', 'Full HD / 4K Resolution', 'High Brightness Panel', 'Wide Viewing Angle 178°', 'Remote Content Management'],
  },
  {
    id: 'indoor-racks', number: '11', title: 'Indoor Racks', image: imgIndoorRacks,
    text: 'Indoor server and network rack enclosures available in wall-mount and floor-mount variants. Built from cold-rolled / galvanized steel with powder-coated finish, fans for heat dissipation, PDU with surge protection, and PVC cable management.',
    specs: ['19-inch Standard Width', 'Wall & Floor Mount Variants', 'Powder-Coated CRCA Steel', 'Fan for Heat Dissipation', 'PDU with Surge Protection', 'PVC Cable Manager'],
  },
  {
    id: 'ir-led-illuminator', number: '12', badge: 'New', title: 'IR LED Illuminator', image: imgIRIlluminator,
    imageAlt: 'Sensecure high-performance IR LED Illuminator for CCTV and ANPR',
    text: 'High-performance 850 nm infrared lighting designed to enhance night-time imaging for CCTV and ANPR applications. The illuminator uses 40 high-power IR LEDs with automatic day/night operation and a rugged IP66-rated housing for indoor and outdoor use.',
    specs: ['Up to 280 m IR distance', '40 × 1 W high-power IR LEDs', '850 nm wavelength', '46 W power consumption', 'IP66 weatherproof protection', 'Automatic CDS day/night switch', 'AC 110–220 V, 50/60 Hz', 'Aluminium die-cast housing'],
    models: [
      ['SSE-IR-46-850-15', '15°', '280 m'],
      ['SSE-IR-46-850-30', '30°', '200 m'],
      ['SSE-IR-46-850-45', '45°', '120 m'],
      ['SSE-IR-46-850-60', '60°', '100 m'],
    ],
  },
];

/* ── Animations ── */

function ProductTag({ number, badge }) {
  return (
    <Box sx={{
      display: 'inline-flex', alignItems: 'center', gap: '5px', borderRadius: '30px',
      border: `1px solid ${C.amberLight}`, background: C.amberLight, color: C.amberTag,
      fontSize: '9px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase',
      fontFamily: BODY, px: '10px', py: '5px', mb: '24px',
    }}>
      Product {number}{badge ? ` · ${badge}` : ''}
    </Box>
  );
}

function SpecItem({ label }) {
  return (
    <Box sx={{
      display: 'flex', alignItems: 'center', gap: '7px', width: 'fit-content', cursor: 'default',
      transition: 'transform 0.25s ease',
      '& p': { transition: 'color 0.25s ease' },
      '&:hover': { transform: 'translateX(6px)' },
      '&:hover p': { color: C.amber },
    }}>
      <CheckCircleIcon sx={{ fontSize: '12px', color: C.specIcon, flexShrink: 0 }} />
      <Typography sx={{ fontFamily: BODY, fontSize: '12px', color: '#425a6a', lineHeight: 1.5 }}>
        {label}
      </Typography>
    </Box>
  );
}

export default function Products() {
  return (
    <Box sx={{ background: C.pageBg, minHeight: '100vh' }}>

      {/* PAGE HERO */}
      <PageHero
        animate
        eyebrow="Our products"
        title="Complete"
        highlight="infrastructure"
        secondLine="solutions."
        description="Government-approved, ISO-certified traffic management solutions manufactured in India."
      />

      {/* SECTION HEADING */}
      <Box component="section" sx={{ pt: { xs: '65px', md: '95px' }, pb: 0, background: C.pageBg }}>
        <Container maxWidth="lg">
          <Reveal>
            <Box sx={{ textAlign: 'center', maxWidth: '720px', mx: 'auto', mb: '55px' }}>
              <Typography sx={{ fontFamily: BODY, fontSize: '10px', fontWeight: 800, letterSpacing: '2.5px', textTransform: 'uppercase', color: C.amber, mb: '14px' }}>
                Product Portfolio
              </Typography>
              <Typography component="h2" sx={{
                fontFamily: HEAD, fontWeight: 800,
                fontSize: { xs: '30px', md: 'clamp(32px,4vw,46px)' },
                lineHeight: 1.15, letterSpacing: '-1.8px', color: C.ink,
                mb: '14px', mt: 0, '& span': { color: C.amber },
              }}>
                Engineered for <span>real-world operations</span>
              </Typography>
              <Typography sx={{ fontFamily: BODY, fontSize: '14px', color: C.muted, lineHeight: 1.8, mb: '20px' }}>
                Explore the product range and specifications included in the Sensecure product brochure.
              </Typography>
              <Box sx={{ width: '52px', height: '2px', background: `linear-gradient(90deg,${C.amber},#f3bd4e)`, mx: 'auto' }} />
            </Box>
          </Reveal>
        </Container>
      </Box>

      {/* PRODUCT ROWS */}
      <Box sx={{ pb: { xs: '60px', md: '95px' }, background: C.pageBg }}>
        <Container maxWidth="lg">
          {products.map((product, index) => (
            <Box
              key={product.id}
              id={product.id}
              component="article"
              sx={{
                py: { xs: '36px', md: '46px' },
                borderBottom: `1px solid ${C.line}`,
                '&:last-child': { borderBottom: 'none' },
                position: 'relative',
                '&::after': {
                  content: '""', position: 'absolute', left: { xs: 0, sm: '-24px' }, right: { xs: 0, sm: '-24px' }, bottom: 0, height: '1px',
                  background: `linear-gradient(90deg,transparent,${C.amber},transparent)`,
                  transform: 'scaleX(0)', transition: 'transform 0.6s ease',
                },
                '&:hover::after': { transform: 'scaleX(1)' },
              }}
            >
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,5fr) minmax(0,7fr)' }, gap: { xs: '24px', md: '48px' }, alignItems: 'center' }}>
                {/* Image */}
                <Box>
                  <Reveal>
                    <Box sx={{
                      overflow: 'hidden', borderRadius: '14px', boxShadow: C.shadow, lineHeight: 0,
                      transition: 'transform 0.5s ease',
                      '&:hover': { transform: 'scale(1.032)' },
                    }}>
                      <Box
                        component="img"
                        src={product.image}
                        alt={product.imageAlt || product.title}
                        loading={index > 2 ? 'lazy' : 'eager'}
                        sx={{
                          display: 'block', width: '100%',
                          height: { xs: '230px', sm: '280px', md: '300px' },
                          objectFit: 'cover',
                        }}
                      />
                    </Box>
                  </Reveal>
                </Box>

                {/* Copy */}
                <Box>
                  <Reveal delay={0.15}>
                    <ProductTag number={product.number} badge={product.badge} />
                    <Typography component="h2" sx={{ fontFamily: HEAD, fontWeight: 800, fontSize: { xs: '22px', md: '27px' }, letterSpacing: '-0.8px', lineHeight: 1.2, color: C.ink, mb: '12px', mt: 0 }}>
                      {product.title}
                    </Typography>
                    <Typography sx={{ fontFamily: BODY, fontSize: '13px', lineHeight: 1.85, color: C.muted, mb: '20px' }}>
                      {product.text}
                    </Typography>
  
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', columnGap: '20px', rowGap: '10px', mb: '22px' }}>
                      {product.specs.map((spec) => <SpecItem key={spec} label={spec} />)}
                    </Box>
  
                    {product.models && (
                      <Box sx={{ mb: '22px', p: '17px 18px', background: '#fffefa', border: `1px solid ${C.line}`, borderRadius: '12px', overflowX: 'auto' }}>
                        <Typography sx={{ fontFamily: HEAD, fontWeight: 800, fontSize: '14px', color: C.ink, mb: '12px' }}>
                          Available model variants
                        </Typography>
                        <Box component="table" sx={{
                          width: '100%', fontSize: '11px', borderCollapse: 'collapse',
                          '& th': { background: C.ink, color: '#fff', fontSize: '9px', letterSpacing: '0.4px', p: '10px', textAlign: 'left', fontFamily: BODY },
                          '& td': {
                            p: '9px 10px', color: C.muted, borderBottom: `1px solid ${C.line}`, fontFamily: BODY,
                            '&:first-of-type': { fontWeight: 800, color: C.ink, whiteSpace: 'nowrap' },
                          },
                        }}>
                          <thead>
                            <tr><th>Model No.</th><th>Beam Angle</th><th>IR Distance (850 nm)</th></tr>
                          </thead>
                          <tbody>
                            {product.models.map((row) => (
                              <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>
                            ))}
                          </tbody>
                        </Box>
                      </Box>
                    )}
  
                    <Box
                      component={Link}
                      to={`/contact?product=${encodeURIComponent(product.id)}`}
                      sx={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        fontFamily: BODY, fontSize: '13px', fontWeight: 800, color: C.amberDark,
                        textDecoration: 'none', transition: 'gap 0.25s ease',
                        '&:hover': { gap: '11px', color: C.amberDark },
                        '& svg': { fontSize: '14px', transition: 'transform 0.25s ease' },
                        '&:hover svg': { transform: 'translateX(3px)' },
                      }}
                    >
                      Enquire about this product
                      <EastIcon />
                    </Box>
                  </Reveal>
                </Box>
              </Box>
            </Box>
          ))}
        </Container>
      </Box>

      {/* CTA BAND */}
      <Box component="section" sx={{
        background: `radial-gradient(circle at 85% 40%, rgba(243,197,93,0.18), transparent 35%), ${C.ctaBg}`, py: { xs: '50px', md: '65px' }, position: 'relative', overflow: 'hidden',
        '&::after': {
          content: '""', position: 'absolute', width: '370px', height: '370px',
          border: '1px solid rgba(243,197,93,0.13)', borderRadius: '50%', right: '5%', top: '-220px',
          boxShadow: '0 0 0 45px rgba(243,197,93,0.04), 0 0 0 90px rgba(243,197,93,0.025)',
          pointerEvents: 'none',
        },
      }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: { xs: '24px', md: '40px' } }}>
              <Box sx={{ flex: '1 1 300px' }}>
                <Typography component="h2" sx={{ fontFamily: HEAD, fontWeight: 800, fontSize: { xs: '24px', md: 'clamp(26px,3.5vw,38px)' }, letterSpacing: '-1px', color: '#fff', mb: '10px', mt: 0 }}>
                  Looking for a product specification?
                </Typography>
                <Typography sx={{ fontFamily: BODY, fontSize: '13px', color: '#c7d6dd', mb: 0 }}>
                  Contact our team for product details, quotations and technical support.
                </Typography>
              </Box>
              <Button
                component={Link}
                to="/contact"
                endIcon={<NorthEastIcon sx={{ fontSize: '14px !important' }} />}
                sx={{
                  px: '22px', py: '14px', fontSize: '12px', fontWeight: 800, fontFamily: BODY,
                  letterSpacing: '0.3px', textTransform: 'none', background: '#fffefa', color: '#17212a',
                  borderRadius: '6px', border: '1px solid rgba(255,255,255,0.3)', whiteSpace: 'nowrap',
                  flexShrink: 0, boxShadow: '0 10px 28px rgba(0,0,0,0.12)',
                  transition: 'transform 0.25s, background 0.25s, box-shadow 0.25s',
                  '&:hover': { background: '#f3bd4e', transform: 'translateY(-3px)', boxShadow: '0 14px 32px rgba(0,0,0,0.18)' },
                }}
              >
                Request Product Enquiry
              </Button>
            </Box>
          </Reveal>
        </Container>
      </Box>
    </Box>
  );
}