import { keyframes } from '@mui/material/styles';
import { Box, Container, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

const BODY = '"DM Sans", sans-serif';

const riseUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export default function PageHero({
  eyebrow, title, highlight, description, nowrapHighlight = false, secondLine, breadcrumb, animate = true,
}) {
  const { pathname } = useLocation();

  // Breadcrumb name from the URL, unless one is supplied
  const currentPage = pathname === '/'
    ? 'Home'
    : pathname.split('/').filter(Boolean).pop()
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
  const pageName = breadcrumb || currentPage;

  // Bottom-to-top entrance on page load, unless animate={false}
  const onLoad = (delay) => (animate ? {
    animation: `${riseUp} 0.8s cubic-bezier(.22,.68,0,1) ${delay}s both`,
    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  } : {});

  return (
    <Box component="section" data-no-reveal sx={{
      position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(135deg,#f5f1e8 0%,#efe9dd 100%)',
      pt: { xs: '70px', md: '115px' }, pb: { xs: '55px', md: '100px' },
      '&::before': {
        content: '""', position: 'absolute', top: 0, bottom: 0, left: 0, width: '35%',
        backgroundImage: 'radial-gradient(rgba(184,121,8,0.12) 1px, transparent 1px)',
        backgroundSize: '18px 18px', pointerEvents: 'none',
      },
      '&::after': {
        content: '""', position: 'absolute', borderRadius: '50%',
        width: { xs: '240px', md: '460px' }, height: { xs: '240px', md: '460px' },
        right: { xs: '-100px', md: '-140px' }, top: { xs: '-120px', md: '-220px' },
        border: '1px solid rgba(184,121,8,0.10)', pointerEvents: 'none',
        boxShadow: '0 0 0 45px rgba(184,121,8,0.04), 0 0 0 90px rgba(184,121,8,0.02)',
      },
    }}>
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', mb: '22px', ...onLoad(0.1) }}>
          <Box sx={{ width: '26px', height: '2px', background: '#d28a12' }} />
          <Typography component="span" sx={{ fontFamily: BODY, fontSize: '10px', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', color: '#b97809' }}>
            {eyebrow}
          </Typography>
        </Box>

        <Typography component="h1" sx={{
          ...onLoad(0.25),
          fontFamily: '"Manrope", sans-serif', fontWeight: 800, color: '#202a32',
          fontSize: { xs: '36px', sm: '48px', md: 'clamp(48px,4.1vw,62px)' },
          lineHeight: 1.12, letterSpacing: { xs: '-1.5px', md: '-2px' }, mb: '18px',
        }}>
          {title}{' '}
          {highlight && (
            <Box component="span" sx={{ color: '#b97809', whiteSpace: nowrapHighlight ? 'nowrap' : 'normal' }}>
              {highlight}
            </Box>
          )}
          {secondLine && <Box component="span" sx={{ display: 'block' }}>{secondLine}</Box>}
        </Typography>

        {description && (
          <Typography sx={{ fontFamily: BODY, maxWidth: '660px', fontSize: { xs: '13px', md: '15px' }, lineHeight: 1.8, color: '#68727a', ...onLoad(0.4) }}>
            {description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', mt: '24px', fontFamily: BODY, fontSize: '12.5px', color: '#565f66', ...onLoad(0.55) }}>
          <Box component={Link} to="/" sx={{ color: '#b97809', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
            Home
          </Box>
          {pageName !== 'Home' && (
            <>
              <span>/</span>
              <span>{pageName}</span>
            </>
          )}
        </Box>
      </Container>
    </Box>
  );
}