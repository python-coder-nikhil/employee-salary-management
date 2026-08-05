import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { useState } from 'react'
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom'

const NAV = [
  { label: 'Dashboard', path: '/' },
  { label: 'Employees', path: '/employees' },
  { label: 'Salary Insights', path: '/analytics' },
  { label: 'Ask HR Questions', path: '/ask' },
]

export default function AppLayout() {
  const location = useLocation()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [open, setOpen] = useState(false)

  const navItems = (
    <List sx={{ display: { md: 'flex' }, gap: 0.5, py: { md: 0 } }}>
      {NAV.map((item) => {
        const selected =
          item.path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.path)
        return (
          <ListItemButton
            key={item.path}
            component={RouterLink}
            to={item.path}
            selected={selected}
            onClick={() => setOpen(false)}
            sx={{
              borderRadius: 1.5,
              px: 1.5,
              minHeight: 40,
              '&.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '&:hover': { bgcolor: 'primary.dark' },
              },
            }}
          >
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{ fontSize: 14, fontWeight: selected ? 600 : 500 }}
            />
          </ListItemButton>
        )
      })}
    </List>
  )

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        elevation={0}
        color="inherit"
        sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
      >
        <Toolbar sx={{ gap: 2 }}>
          {isMobile ? (
            <IconButton edge="start" onClick={() => setOpen(true)} aria-label="Open menu">
              <MenuIcon />
            </IconButton>
          ) : null}
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{
              textDecoration: 'none',
              color: 'text.primary',
              fontWeight: 700,
              flexGrow: { xs: 1, md: 0 },
              mr: { md: 3 },
            }}
          >
            CompasHR
          </Typography>
          {!isMobile ? <Box sx={{ flexGrow: 1 }}>{navItems}</Box> : <Box sx={{ flexGrow: 1 }} />}
          <Button
            component={RouterLink}
            to="/employees/new"
            variant="contained"
            size="small"
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            Add employee
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, pt: 1 }}>
          {navItems}
        </Box>
      </Drawer>

      <Container maxWidth="xl" sx={{ py: { xs: 2.5, md: 4 } }}>
        <Outlet />
      </Container>
    </Box>
  )
}
