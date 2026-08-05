import { Box, Paper, Typography } from '@mui/material'

export default function StatCard({ label, value, subtitle, icon }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        height: '100%',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2.5,
        background:
          'linear-gradient(165deg, rgba(255,255,255,0.95) 0%, rgba(241,245,249,0.9) 100%)',
        transition: 'border-color 0.2s ease, transform 0.2s ease',
        '&:hover': {
          borderColor: 'primary.light',
          transform: 'translateY(-1px)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
        <Typography
          variant="body2"
          sx={{ color: 'text.secondary', fontWeight: 500, letterSpacing: '0.02em' }}
        >
          {label}
        </Typography>
        {icon ? (
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 1.5,
              display: 'grid',
              placeItems: 'center',
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              opacity: 0.9,
              '& svg': { fontSize: 20 },
            }}
          >
            {icon}
          </Box>
        ) : null}
      </Box>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          letterSpacing: '-0.03em',
          mt: 1.25,
          fontSize: { xs: '1.5rem', md: '1.75rem' },
        }}
      >
        {value}
      </Typography>
      {subtitle ? (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.75, display: 'block' }}>
          {subtitle}
        </Typography>
      ) : null}
    </Paper>
  )
}
