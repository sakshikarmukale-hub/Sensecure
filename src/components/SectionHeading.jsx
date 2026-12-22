import { Box, Typography } from '@mui/material';

export default function SectionHeading({ eyebrow, title, highlight, description, align = 'center' }) {
  return (
    <Box className={`section-head ${align === 'left' ? 'section-head-left' : ''}`}>
      <div className="section-kicker">{eyebrow}</div>
      <Typography component="h2">{title} <span className="text-teal">{highlight}</span></Typography>
      {description && <Typography component="p">{description}</Typography>}
    </Box>
  );
}
