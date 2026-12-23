
import { useEffect, useState } from 'react';

import {
  Alert,
  Box,
  Button,
  Container,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import {
  AccessTime,
  EmailOutlined,
  LocationOnOutlined,
  NorthEast,
  PhoneOutlined,
} from '@mui/icons-material';

import { useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

const colors = {
  amber: '#b97808',
  amberLight: '#fbf0d8',
  ink: '#202a32',
  muted: '#68727a',
  line: '#e8e2d7',
  surface: '#fffefa',
  soft: '#f5f2eb',
  shadow: '0 20px 55px rgba(20,27,32,0.11)',
};

const contactCardStyles = {
  p: '22px',
  border: `1px solid ${colors.line}`,
  borderRadius: '14px',
  backgroundColor: colors.surface,
  height: '100%',
  transition: 'transform 0.45s ease, box-shadow 0.45s ease, border-color 0.35s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 22px 55px rgba(20,27,32,0.13)',
    borderColor: 'rgba(210,138,18,0.35)',
  },
};

const serviceIconStyles = {
  width: '52px',
  height: '52px',
  borderRadius: '14px',
  backgroundColor: colors.amberLight,
  color: '#a96e08',
  display: 'grid',
  placeItems: 'center',
  mb: '14px',
  transition: 'all 0.35s ease',
  '& svg': {
    fontSize: '22px',
  },
};

const contactLineStyles = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '13px',
  my: '18px',

  '& > svg': {
    color: '#bd7b0d',
    fontSize: '18px',
    flex: '0 0 auto',
  },

  '& b': {
    display: 'block',
    fontSize: '12px',
    fontWeight: 700,
    color: colors.ink,
  },

  '& span': {
    display: 'block',
    fontSize: '11px',
    color: colors.muted,
    lineHeight: 1.6,
  },

  '& a': {
    color: colors.muted,
    textDecoration: 'none',
    transition: 'color 0.25s ease',
    '&:hover': {
      color: colors.amber,
    },
  },
};

const contactTitleStyles = {
  fontFamily: 'Manrope, sans-serif',
  fontSize: '18px',
  fontWeight: 800,
  color: colors.ink,
  mb: '10px',
};

const sectionKickerStyles = {
  fontSize: '10px',
  letterSpacing: '2.5px',
  fontWeight: 800,
  color: colors.amber,
  textTransform: 'uppercase',
};

const mainTitleStyles = {
  fontFamily: 'Manrope, sans-serif',
  fontSize: '32px',
  lineHeight: 1.2,
  fontWeight: 800,
  color: colors.ink,
  my: '12px',
  mb: '24px',
};

export default function Contact() {
  const location = useLocation();

  const queryProduct =
    new URLSearchParams(location.search).get('product') || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: queryProduct || 'Project enquiry',
    message: '',
  });

  const [error, setError] = useState('');

  useEffect(() => {
    setForm((current) => ({
      ...current,
      subject: queryProduct || current.subject,
    }));
  }, [queryProduct]);

  const update = (field) => (event) =>
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }));

  const submit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setError('Please complete your name, email and message.');
      return;
    }

    const subject = encodeURIComponent(
      `${form.subject || 'Website enquiry'} — ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nSubject: ${form.subject}\n\n${form.message}`
    );

    window.location.href =
      `mailto:sales@sensecure.in?subject=${subject}&body=${body}`;

    setError('');
  };

  return (
    <>
      {/* Page Hero */}
      <PageHero
        eyebrow="Get in touch"
        title="Let's discuss"
        highlight="your project."
        description="Ready to discuss your traffic infrastructure project? Contact our expert team for consultation, quotes and technical support."
      />

      {/* Contact Information and Form */}
      <Box
        component="section"
        sx={{
          py: { xs: '70px', md: '95px' },
          backgroundColor: '#fbfaf6',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.15fr) minmax(330px, 0.85fr)',
              gap: '44px',
              alignItems: 'start',

              '@media (max-width: 991px)': {
                gridTemplateColumns: '1fr',
              },
            }}
          >
            {/* Contact Information */}
            <Box>
              <Typography
                component="div"
                sx={sectionKickerStyles}
              >
                Contact information
              </Typography>

              <Typography
                component="h2"
                sx={mainTitleStyles}
              >
                Talk to our team
              </Typography>

              {/* Contact Cards */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '14px',

                  '@media (max-width: 767px)': {
                    gridTemplateColumns: '1fr',
                  },
                }}
              >
                {/* Phone */}
                <Box sx={contactCardStyles}>
                  <Box sx={serviceIconStyles}>
                    <PhoneOutlined />
                  </Box>

                  <Typography
                    component="h3"
                    sx={contactTitleStyles}
                  >
                    Phone
                  </Typography>

                  <Box sx={contactLineStyles}>
                    <PhoneOutlined />
                    <Box>
                      <Typography component="b">
                        0755 424 4139
                      </Typography>
                      <Typography component="span">
                        Sales & inquiries
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={contactLineStyles}>
                    <PhoneOutlined />
                    <Box>
                      <Typography component="b">
                        +91 81781 19860
                      </Typography>
                      <Typography component="span">
                        Technical support
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Email */}
                <Box sx={contactCardStyles}>
                  <Box sx={serviceIconStyles}>
                    <EmailOutlined />
                  </Box>

                  <Typography
                    component="h3"
                    sx={contactTitleStyles}
                  >
                    Email
                  </Typography>

                  <Box sx={contactLineStyles}>
                    <EmailOutlined />
                    <Box>
                      <Typography component="b">
                        <Box
                          component="a"
                          href="mailto:info@sensecure.in"
                        >
                          info@sensecure.in
                        </Box>
                      </Typography>
                      <Typography component="span">
                        General inquiries
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={contactLineStyles}>
                    <EmailOutlined />
                    <Box>
                      <Typography component="b">
                        <Box
                          component="a"
                          href="mailto:sales@sensecure.in"
                        >
                          sales@sensecure.in
                        </Box>
                      </Typography>
                      <Typography component="span">
                        Sales department
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Address */}
                <Box sx={contactCardStyles}>
                  <Box sx={serviceIconStyles}>
                    <LocationOnOutlined />
                  </Box>

                  <Typography
                    component="h3"
                    sx={contactTitleStyles}
                  >
                    Address
                  </Typography>

                  <Box sx={contactLineStyles}>
                    <LocationOnOutlined />
                    <Box>
                      <Typography component="b">
                        Sensecure Integrated Solutions Pvt. Ltd.
                      </Typography>

                      <Typography component="span">
                        C/O NCHSE, Second Floor
                        <br />
                        Above SBI Sahapura Branch
                        <br />
                        Arera Colony, Madhya Pradesh 462016, India
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Business Hours */}
                <Box sx={contactCardStyles}>
                  <Box sx={serviceIconStyles}>
                    <AccessTime />
                  </Box>

                  <Typography
                    component="h3"
                    sx={contactTitleStyles}
                  >
                    Business hours
                  </Typography>

                  <Box sx={contactLineStyles}>
                    <AccessTime />
                    <Box>
                      <Typography component="b">
                        Monday – Friday
                      </Typography>
                      <Typography component="span">
                        9:00 AM – 6:00 PM
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={contactLineStyles}>
                    <AccessTime />
                    <Box>
                      <Typography component="b">
                        Saturday
                      </Typography>
                      <Typography component="span">
                        9:00 AM – 2:00 PM
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={contactLineStyles}>
                    <AccessTime />
                    <Box>
                      <Typography component="b">
                        Sunday
                      </Typography>
                      <Typography component="span">
                        Closed
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* WhatsApp Button */}
              <Button
                sx={{
                  mt: 3,
                  backgroundColor: '#d28a12',
                  color: '#151b20',
                  fontSize: '12px',
                  fontWeight: 800,
                  textTransform: 'none',
                  px: 2.75,
                  py: 1.4,
                  borderRadius: '6px',
                  transition: 'all 0.3s ease',

                  '&:hover': {
                    backgroundColor: '#b97808',
                    color: '#fff',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 25px rgba(210,138,18,0.2)',
                  },
                }}
                component="a"
                href="https://wa.me/918178119860"
                target="_blank"
                rel="noreferrer"
                variant="contained"
                endIcon={<NorthEast />}
              >
                Request Quote via WhatsApp
              </Button>
            </Box>

            {/* Contact Form */}
            <Box
              component="form"
              id="contact-form"
              onSubmit={submit}
              sx={{
                p: '34px',
                minWidth: 0,
                borderRadius: '16px',
                backgroundColor: colors.surface,
                boxShadow: colors.shadow,
                border: `1px solid ${colors.line}`,
                transition: 'transform 0.5s ease, box-shadow 0.5s ease',

                '&:hover': {
                  boxShadow: '0 25px 65px rgba(20,27,32,0.12)',
                },

                '& .MuiTextField-root .MuiOutlinedInput-root': {
                  borderRadius: '7px',
                  backgroundColor: colors.surface,
                  fontSize: '13px',
                },

                '& .MuiInputLabel-root': {
                  fontSize: '13px',
                },

                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#e1d9cb',
                },

                '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline':
                  {
                    borderColor: '#d28a12',
                  },

                '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
                  {
                    borderColor: '#d28a12',
                  },

                '& .MuiButton-root': {
                  fontSize: '12px',
                },

                '@media (max-width: 767px)': {
                  p: '22px',
                },
              }}
            >
              <Typography
                component="div"
                sx={sectionKickerStyles}
              >
                Send us a message
              </Typography>

              <Typography
                component="h2"
                sx={mainTitleStyles}
              >
                How can we help?
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: colors.muted,
                  fontSize: '13px',
                  lineHeight: 1.7,
                  mt: '-12px',
                  mb: '22px',
                }}
              >
                Share a few details and your email application will
                open with the enquiry addressed to our sales team.
              </Typography>

              <Stack spacing={2}>
                <TextField
                  label="Your name"
                  value={form.name}
                  onChange={update('name')}
                  required
                  fullWidth
                  size="small"
                />

                <TextField
                  label="Email address"
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  required
                  fullWidth
                  size="small"
                />

                <TextField
                  label="Phone number"
                  value={form.phone}
                  onChange={update('phone')}
                  fullWidth
                  size="small"
                />

                <TextField
                  label="Enquiry type"
                  select
                  value={form.subject}
                  onChange={update('subject')}
                  fullWidth
                  size="small"
                >
                  {[
                    'Project enquiry',
                    'Product enquiry',
                    'Technical support',
                    'Partnership',
                    'Traffic Signal Systems',
                    'Boom Barriers',
                    'Commercial Displays',
                    'Public Address System',
                    queryProduct,
                  ]
                    .filter(
                      (value, index, self) =>
                        value && self.indexOf(value) === index
                    )
                    .map((value) => (
                      <MenuItem value={value} key={value}>
                        {value}
                      </MenuItem>
                    ))}
                </TextField>

                <TextField
                  label="Message"
                  value={form.message}
                  onChange={update('message')}
                  required
                  fullWidth
                  multiline
                  minRows={5}
                />

                {error && (
                  <Alert severity="warning">
                    {error}
                  </Alert>
                )}

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  endIcon={<NorthEast />}
                  sx={{
                    backgroundColor: '#d28a12',
                    color: '#151b20',
                    fontWeight: 800,
                    fontSize: '12px',
                    textTransform: 'none',
                    borderRadius: '7px',
                    py: 1.5,
                    boxShadow: 'none',
                    transition: 'all 0.3s ease',

                    '&:hover': {
                      backgroundColor: '#b97808',
                      color: '#fff',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Prepare Enquiry Email
                </Button>

                <Typography
                  variant="caption"
                  sx={{
                    color: colors.muted,
                    fontSize: '11px',
                    lineHeight: 1.6,
                  }}
                >
                  This frontend form uses your device's configured
                  email application. It does not send or store
                  messages on a server.
                </Typography>
              </Stack>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Google Map Section */}
      <Box
        component="section"
        sx={{
          pt: '30px',
          pb: { xs: '70px', md: '95px' },
          backgroundColor: colors.soft,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              height: '100%',
              minHeight: '620px',
              p: 'clamp(24px, 3vw, 38px)',
              border: `1px solid ${colors.line}`,
              borderRadius: '24px',
              backgroundColor: colors.surface,
              boxShadow: '0 18px 50px rgba(15,25,35,0.07)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',

              '@media (max-width: 991px)': {
                minHeight: '520px',
              },

              '@media (max-width: 575px)': {
                minHeight: '480px',
                p: '20px',
              },
            }}
          >
            {/* Map Heading */}
            <Box>
              <Box
                component="span"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  mb: 1.75,
                  borderRadius: '30px',
                  px: 1.5,
                  py: 0.75,
                  backgroundColor: '#fbf0d8',
                  color: '#996309',
                  fontSize: '9px',
                  fontWeight: 800,
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase',
                }}
              >
                Find our office
              </Box>

              <Typography
                component="h2"
                sx={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '27px',
                  fontWeight: 800,
                  color: colors.ink,
                  mt: 1,
                  mb: 1,
                }}
              >
                Visit us in Bhopal
              </Typography>

              <Typography
                component="p"
                sx={{
                  fontSize: '13px',
                  color: colors.muted,
                  mb: 0,
                }}
              >
                Get directions to Sensecure Integrated Solutions.
              </Typography>
            </Box>

            {/* Google Map */}
            <Box
              sx={{
                position: 'relative',
                flex: 1,
                minHeight: '430px',
                backgroundColor: '#e9edf0',
                border: '1px solid rgba(20,30,40,0.10)',
                borderRadius: '14px',
                overflow: 'hidden',

                '& iframe': {
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  minHeight: '430px',
                  border: 0,
                },

                '@media (max-width: 991px)': {
                  minHeight: '360px',
                  '& iframe': {
                    minHeight: '360px',
                  },
                },

                '@media (max-width: 575px)': {
                  minHeight: '320px',
                  '& iframe': {
                    minHeight: '320px',
                  },
                },
              }}
            >
              <Box
                component="iframe"
                title="Map showing Sensecure Integrated Solutions office in Arera Colony, Bhopal"
                src="https://www.google.com/maps?q=Sensecure%20Integrated%20Solutions%20Arera%20Colony%20Bhopal&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sx={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  minHeight: '430px',
                  border: 0,
                }}
              />
            </Box>

            {/* Map Address */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                color: colors.muted,
                fontSize: '13px',
                lineHeight: 1.7,

                '& svg': {
                  color: '#bd7b0d',
                  fontSize: '17px',
                  flex: '0 0 auto',
                  mt: '2px',
                },
              }}
            >
              <LocationOnOutlined />

              <Box component="span">
                Sensecure Integrated Solutions Pvt. Ltd., C/O NCHSE,
                Second Floor, Above SBI Sahapura Branch, Arera Colony,
                Bhopal, Madhya Pradesh 462016, India
              </Box>
            </Box>

            {/* Directions Button */}
            <Button
              component="a"
              href="https://www.google.com/maps/search/?api=1&query=Sensecure+Integrated+Solutions+Arera+Colony+Bhopal"
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              endIcon={<NorthEast />}
              sx={{
                alignSelf: 'flex-start',
                color: '#a96e08',
                borderColor: '#d28a12',
                fontSize: '12px',
                fontWeight: 800,
                textTransform: 'none',
                px: 2.5,
                py: 1.2,
                borderRadius: '6px',

                '&:hover': {
                  backgroundColor: '#fbf0d8',
                  borderColor: '#b97808',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Get Directions
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}
