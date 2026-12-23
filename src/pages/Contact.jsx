import { Box, Button, Container, Typography } from '@mui/material';
import { EmailOutlined, LocationOn, LocationOnOutlined, NorthEast, OpenInNew, PhoneOutlined, WhatsApp } from '@mui/icons-material';
import PageHero from '../components/PageHero.jsx';

const DIRECTIONS_URL = 'https://google.com/maps/search/?api=1&query=Sensecure%20Integrated%20Solutions%20Pvt.%20Ltd.%2C%20C/O%20NCHSE%2C%20Second%20Floor%2C%20Above%20SBI%20Sahapura%20Branch%2C%20Arera%20Colony%2C%20Bhopal%2C%20Madhya%20Pradesh%20462016%2C%20India';

const BODY = '"DM Sans", sans-serif';
const HEAD = '"Manrope", sans-serif';

const card = {
  minWidth: 0, background: '#fffefa', border: '1px solid #e8e2d7', borderRadius: '20px',
  boxShadow: '0 20px 55px rgba(20,27,32,.07)',
  transition: 'transform .3s ease, border-color .3s ease, box-shadow .3s ease',
  '&:hover': { transform: 'translateY(-8px)', borderColor: '#f0d49c', boxShadow: '0 24px 60px rgba(20,27,32,.12)' },
};

const amberButton = {
  background: '#d28a12', color: '#202a32', fontFamily: BODY, fontWeight: 800, fontSize: '12px',
  textTransform: 'none', minHeight: '46px', px: '22px', borderRadius: '6px', boxShadow: 'none',
  transition: 'background 0.25s, box-shadow 0.25s, transform 0.15s',
  '&:hover': { background: '#f3bd4e', boxShadow: '0 10px 24px rgba(210,138,18,.25)', transform: 'translateY(-2px)' },
  '&:active': { background: '#1a73e8', color: '#fff', boxShadow: '0 4px 14px rgba(26,115,232,.35)', transform: 'translateY(0)' },
};

const title = { fontFamily: HEAD, fontWeight: 800, color: '#202a32', letterSpacing: '-0.4px' };

const details = [
  { Icon: PhoneOutlined, heading: 'Phone', lines: [
    ['0755 424 4139', 'tel:07554244139'], ['Sales & inquiries'],
    ['+91 81781 19860', 'tel:+918178119860'], ['Technical support']] },
  { Icon: EmailOutlined, heading: 'Email', lines: [
    ['info@sensecure.in', 'mailto:info@sensecure.in'], ['General inquiries'],
    ['sales@sensecure.in', 'mailto:sales@sensecure.in'], ['Sales department']] },
  { Icon: LocationOnOutlined, heading: 'Address', lines: [
    ['Sensecure Integrated Solutions Pvt. Ltd.'], ['C/O NCHSE, Second Floor'],
    ['Above SBI Sahapura Branch'], ['Arera Colony, Madhya Pradesh 462016, India']] },
];

const hours = [['Monday – Friday', '9:00 AM – 6:00 PM'], ['Saturday', '9:00 AM – 2:00 PM'], ['Sunday', 'Closed']];

function Pill({ children }) {
  return (
    <Box component="span" sx={{ display: 'inline-block', background: '#fbf0d8', color: '#996309', borderRadius: '30px', px: '10px', py: '5px', fontFamily: BODY, fontSize: '9px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
      {children}
    </Box>
  );
}

export default function Contact() {
  return <>
    <PageHero eyebrow="Get in touch" title="Let's discuss" highlight="your project." description="Ready to discuss your traffic infrastructure project? Contact our expert team for consultation, quotes and technical support." />

    <Box component="section" sx={{ background: '#fbfaf6', py: { xs: '50px', md: '80px' } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,468fr) minmax(0,664fr)' }, gap: '24px', alignItems: 'start' }}>

          {/* Contact information */}
          <Box sx={{ ...card, p: { xs: '22px', sm: '30px 28px' }, background: 'radial-gradient(circle at 50% 50%, rgba(243,189,78,.10), transparent 55%), #fffefa' }}>
            <Pill>Contact information</Pill>
            <Typography component="h2" sx={{ ...title, fontSize: '19px', mt: '16px', mb: '20px' }}>Talk to our team</Typography>

            {details.map(({ Icon, heading, lines }) => (
              <Box key={heading} sx={{ display: 'flex', gap: '14px', mb: '18px' }}>
                <Icon sx={{ color: '#b97809', fontSize: '22px', mt: '2px' }} />
                <Box sx={{ minWidth: 0 }}>
                  <Typography component="h3" sx={{ ...title, fontSize: '12.5px', mb: '2px' }}>{heading}</Typography>
                  {lines.map(([text, href]) => (
                    <Typography
                      key={text}
                      component={href ? 'a' : 'span'}
                      href={href}
                      sx={{ display: 'block', fontFamily: BODY, fontSize: '11.5px', lineHeight: 1.55, color: '#68727a', textDecoration: 'none', overflowWrap: 'anywhere', ...(href && { '&:hover': { color: '#b97809' } }) }}
                    >
                      {text}
                    </Typography>
                  ))}
                </Box>
              </Box>
            ))}

            <Box sx={{ borderTop: '1px solid #d9d6cf', pt: '22px' }}>
              <Typography component="h3" sx={{ ...title, fontSize: '19px', mb: '22px' }}>Business hours</Typography>
              {hours.map(([day, time]) => (
                <Box key={day} sx={{ display: 'flex', justifyContent: 'space-between', gap: '12px', mb: '17px', fontFamily: BODY, fontSize: '14px', color: '#425a6a' }}>
                  <span>{day}</span>
                  <Box component="b" sx={{ color: '#202a32', textAlign: 'right' }}>{time}</Box>
                </Box>
              ))}
            </Box>

            <Button fullWidth href="https://wa.me/918178119860" target="_blank" rel="noreferrer" endIcon={<WhatsApp />} sx={{ ...amberButton, mt: '6px' }}>
              Request Quote via WhatsApp
            </Button>
          </Box>

          {/* Office map */}
          <Box sx={{ ...card, p: { xs: '22px', sm: '38px' } }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', mb: '28px' }}>
              <Box>
                <Pill>Find our office</Pill>
                <Typography component="h2" sx={{ ...title, fontSize: '25px', mt: '12px' }}>Visit us in Bhopal</Typography>
                <Typography sx={{ fontFamily: BODY, fontSize: '14px', color: '#68727a', mt: '4px' }}>Get directions to Sensecure Integrated Solutions.</Typography>
              </Box>
              <Button href={DIRECTIONS_URL} target="_blank" rel="noreferrer" endIcon={<NorthEast />} sx={amberButton}>Get Directions</Button>
            </Box>

            <Box sx={{ position: 'relative', height: { xs: '300px', md: '440px' }, overflow: 'hidden', borderRadius: '16px', border: '1px solid #e8e2d7' }}>
              <Box
                component="iframe"
                title="Map showing Sensecure Integrated Solutions office in Arera Colony, Bhopal"
                src="https://www.google.com/maps?q=Sensecure%20Integrated%20Solutions%20Arera%20Colony%20Bhopal&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                /* extra height at the top pushes Google's info box out of view */
                sx={{ position: 'absolute', left: 0, top: { xs: '-70px', md: '-220px' }, width: '100%', height: { xs: '370px', md: '660px' }, border: 0 }}
              />
              <Box
                component="a"
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noreferrer"
                sx={{
                  position: 'absolute', top: '9px', left: '9px', width: '130px', height: '34px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                  background: '#fff', color: '#1a73e8', borderRadius: '2px',
                  boxShadow: '0 1px 4px rgba(0,0,0,.3)', textDecoration: 'none',
                  fontFamily: 'Roboto, Arial, sans-serif', fontSize: '14px', fontWeight: 500,
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                Open in Maps <OpenInNew sx={{ fontSize: '15px' }} />
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: '10px', mt: '20px' }}>
              <LocationOn sx={{ color: '#d28a12', fontSize: '20px' }} />
              <Typography sx={{ fontFamily: BODY, fontSize: '13px', lineHeight: 1.7, color: '#68727a' }}>
                Sensecure Integrated Solutions Pvt. Ltd., C/O NCHSE, Second Floor, Above SBI Sahapura Branch, Arera Colony, Bhopal, Madhya Pradesh 462016, India
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  </>;
}