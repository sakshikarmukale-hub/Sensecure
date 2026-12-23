import { Box, Typography } from '@mui/material';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}) {
  return (
    <Box
      className="section-head"
      sx={{
        maxWidth: '760px',
        margin: '0 auto 48px',
        ...(align === 'left' && {
          textAlign: 'left',
          marginLeft: 0,
        }),
        ...(align !== 'left' && {
          textAlign: 'center',
        }),
      }}
    >
      {/* Eyebrow */}
      <Box
        component="div"
        sx={{
          fontSize: '10px',
          letterSpacing: '2.5px',
          fontWeight: 800,
          color: '#b97808',
          textTransform: 'uppercase',
        }}
      >
        {eyebrow}
      </Box>

      {/* Heading */}
      <Typography
        component="h2"
        sx={{
          fontFamily: 'Manrope, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(30px, 4vw, 46px)',
          lineHeight: 1.15,
          letterSpacing: '-1.8px',
          color: '#202a32',
          margin: '14px 0',
        }}
      >
        {title}{' '}
        <Box
          component="span"
          sx={{
            color: '#b97808',
          }}
        >
          {highlight}
        </Box>
      </Typography>

      {/* Description */}
      {description && (
        <Typography
          component="p"
          sx={{
            color: '#68727a',
            fontSize: '14px',
            lineHeight: 1.8,
          }}
        >
          {description}
        </Typography>
      )}
    </Box>
  );
}