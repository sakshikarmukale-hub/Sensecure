import { useEffect, useState } from 'react';
import { Alert, Box, Button, Container, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { AccessTime, EmailOutlined, LocationOnOutlined, NorthEast, PhoneOutlined } from '@mui/icons-material';
import { useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

export default function Contact() {
  const location = useLocation();
  const queryProduct = new URLSearchParams(location.search).get('product') || '';
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: queryProduct || 'Project enquiry', message: '' });
  const [error, setError] = useState('');
  useEffect(() => setForm((current) => ({ ...current, subject: queryProduct || current.subject })), [queryProduct]);
  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email and message.');
      return;
    }
    const subject = encodeURIComponent(`${form.subject || 'Website enquiry'} — ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nSubject: ${form.subject}\n\n${form.message}`);
    window.location.href = `mailto:sales@sensecure.in?subject=${subject}&body=${body}`;
    setError('');
  };

  return <>
    <PageHero eyebrow="Get in touch" title="Let's discuss" highlight="your project." description="Ready to discuss your traffic infrastructure project? Contact our expert team for consultation, quotes and technical support." />
    <Box component="section" className="section">
      <Container maxWidth="lg">
        <div className="contact-page-grid">
          <Box>
            <div className="section-kicker">Contact information</div>
            <Typography component="h2" className="contact-main-title">Talk to our team</Typography>
            <div className="contact-cards">
              <div className="contact-card"><div className="service-icon"><PhoneOutlined /></div><Typography component="h3">Phone</Typography><div className="contact-line"><PhoneOutlined /><div><b>0755 424 4139</b><span>Sales & inquiries</span></div></div><div className="contact-line"><PhoneOutlined /><div><b>+91 81781 19860</b><span>Technical support</span></div></div></div>
              <div className="contact-card"><div className="service-icon"><EmailOutlined /></div><Typography component="h3">Email</Typography><div className="contact-line"><EmailOutlined /><div><b><a href="mailto:info@sensecure.in">info@sensecure.in</a></b><span>General inquiries</span></div></div><div className="contact-line"><EmailOutlined /><div><b><a href="mailto:sales@sensecure.in">sales@sensecure.in</a></b><span>Sales department</span></div></div></div>
              <div className="contact-card"><div className="service-icon"><LocationOnOutlined /></div><Typography component="h3">Address</Typography><div className="contact-line"><LocationOnOutlined /><div><b>Sensecure Integrated Solutions Pvt. Ltd.</b><span>C/O NCHSE, Second Floor<br />Above SBI Sahapura Branch<br />Arera Colony, Madhya Pradesh 462016, India</span></div></div></div>
              <div className="contact-card"><div className="service-icon"><AccessTime /></div><Typography component="h3">Business hours</Typography><div className="contact-line"><AccessTime /><div><b>Monday – Friday</b><span>9:00 AM – 6:00 PM</span></div></div><div className="contact-line"><AccessTime /><div><b>Saturday</b><span>9:00 AM – 2:00 PM</span></div></div><div className="contact-line"><AccessTime /><div><b>Sunday</b><span>Closed</span></div></div></div>
            </div>
            <Button sx={{ mt: 3 }} component="a" href="https://wa.me/918178119860" target="_blank" rel="noreferrer" variant="contained" endIcon={<NorthEast />}>Request Quote via WhatsApp</Button>
          </Box>
          <Box component="form" id="contact-form" className="form-panel" onSubmit={submit}>
            <div className="section-kicker">Send us a message</div>
            <Typography component="h2" className="contact-main-title">How can we help?</Typography>
            <Typography component="p" className="form-intro">Share a few details and your email application will open with the enquiry addressed to our sales team.</Typography>
            <Stack spacing={2}>
              <TextField label="Your name" value={form.name} onChange={update('name')} required fullWidth size="small" />
              <TextField label="Email address" type="email" value={form.email} onChange={update('email')} required fullWidth size="small" />
              <TextField label="Phone number" value={form.phone} onChange={update('phone')} fullWidth size="small" />
              <TextField label="Enquiry type" select value={form.subject} onChange={update('subject')} fullWidth size="small">
                {['Project enquiry', 'Product enquiry', 'Technical support', 'Partnership', 'Traffic Signal Systems', 'Boom Barriers', 'Commercial Displays', 'Public Address System', queryProduct].filter((value, index, self) => value && self.indexOf(value) === index).map((value) => <MenuItem value={value} key={value}>{value}</MenuItem>)}
              </TextField>
              <TextField label="Message" value={form.message} onChange={update('message')} required fullWidth multiline minRows={5} />
              {error && <Alert severity="warning">{error}</Alert>}
              <Button type="submit" variant="contained" size="large" endIcon={<NorthEast />}>Prepare Enquiry Email</Button>
              <Typography variant="caption" color="text.secondary">This frontend form uses your device's configured email application. It does not send or store messages on a server.</Typography>
            </Stack>
          </Box>
        </div>
      </Container>
    </Box>
    <Box component="section" className="section section-soft map-section">
      <Container maxWidth="lg">
        <div className="map-panel">
          <div><span className="tag">Find our office</span><Typography component="h2">Visit us in Bhopal</Typography><p>Get directions to Sensecure Integrated Solutions.</p></div>
          <div className="map-frame"><iframe title="Map showing Sensecure Integrated Solutions office in Arera Colony, Bhopal" src="https://www.google.com/maps?q=Sensecure%20Integrated%20Solutions%20Arera%20Colony%20Bhopal&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
          <div className="map-address"><LocationOnOutlined />Sensecure Integrated Solutions Pvt. Ltd., C/O NCHSE, Second Floor, Above SBI Sahapura Branch, Arera Colony, Bhopal, Madhya Pradesh 462016, India</div>
          <Button component="a" href="https://www.google.com/maps/search/?api=1&query=Sensecure+Integrated+Solutions+Arera+Colony+Bhopal" target="_blank" rel="noreferrer" variant="outlined" endIcon={<NorthEast />}>Get Directions</Button>
        </div>
      </Container>
    </Box>
  </>;
}
