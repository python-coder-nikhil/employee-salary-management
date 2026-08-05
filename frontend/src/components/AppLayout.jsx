import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined'
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined'
import AddIcon from '@mui/icons-material/Add'
import { useState } from 'react'
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom'

const DRAWER_WIDTH = 248

const NAV = [
  { label: 'Dashboard', path: '/', icon: <DashboardOutlinedIcon fontSize="small" /> },
  { label: 'Employees', path: '/employees', icon: <GroupsOutlinedIcon fontSize="small" /> },
  { label: 'Salary Insights', path: '/analytics', icon: <InsightsOutlinedIcon fontSize="small" /> },
  { label: 'Ask HR Questions', path: '/ask', icon: <ChatBubbleOutlineOutlinedIcon fontSize="small" /> },
]

function NavList({ onNavigate }) {
  const location = useLocation()

  return (
    <List sx={{ px: 1.5, py: 1 }}>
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
            onClick={onNavigate}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              py: 1.1,
              minHeight: 44,
              '&.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '& .MuiListItemIcon-root': { color: 'inherit' },
                '&:hover': { bgcolor: 'primary.dark' },
              },
              '&:hover': { bgcolor: 'action.hover' },
            }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: selected ? 'inherit' : 'text.secondary' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{ fontSize: 14, fontWeight: selected ? 600 : 500 }}
            />
          </ListItemButton>
        )
      })}
    </List>
  )
}

export default function AppLayout() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const isPhone = useMediaQuery(theme.breakpoints.down('sm'))
  const [mobileOpen, setMobileOpen] = useState(false)

  const brand = (
    <Box sx={{ px: 2.5, py: 2.5, display: 'flex', alignItems: 'center', gap: 1.25 }}>
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: 1.5,
          bgcolor: 'primary.main',
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 800,
          fontSize: 14,
          letterSpacing: '-0.04em',
        }}
      >
        C
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.03em' }}>
          CompasHR
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Salary management
        </Typography>
      </Box>
    </Box>
  )

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {brand}
      <Box sx={{ flex: 1, overflowY: 'auto' }}>
        <NavList onNavigate={() => setMobileOpen(false)} />
      </Box>
      <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="caption" color="text.secondary">
          Internal HR workspace
        </Typography>
      </Box>
    </Box>
  )

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: { xs: '100dvh', md: '100vh' },
        width: '100%',
        overflowX: 'hidden',
      }}
    >
      {isMobile ? (
        <Drawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              borderRight: '1px solid',
              borderColor: 'divider',
              pt: 'env(safe-area-inset-top)',
            },
          }}
        >
          {drawer}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              borderRight: '1px solid',
              borderColor: 'divider',
              bgcolor: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(12px)',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      )}

      <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <AppBar
          position="sticky"
          elevation={0}
          color="inherit"
          sx={{
            bgcolor: 'rgba(255,255,255,0.88)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid',
            borderColor: 'divider',
            pt: 'env(safe-area-inset-top)',
          }}
        >
          <Toolbar
            sx={{
              gap: 1,
              minHeight: { xs: 56, sm: 64 },
              px: { xs: 1.5, sm: 2 },
            }}
          >
            {isMobile ? (
              <IconButton edge="start" onClick={() => setMobileOpen(true)} aria-label="Open menu">
                <MenuIcon />
              </IconButton>
            ) : null}
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              {isMobile ? (
                <Typography sx={{ fontWeight: 700 }} noWrap>
                  CompasHR
                </Typography>
              ) : (
                <Typography variant="body2" color="text.secondary" noWrap>
                  Compensation clarity for HR teams
                </Typography>
              )}
            </Box>
            {isPhone ? (
              <IconButton
                component={RouterLink}
                to="/employees/new"
                color="primary"
                aria-label="Add employee"
                sx={{
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': { bgcolor: 'primary.dark' },
                }}
              >
                <AddIcon />
              </IconButton>
            ) : (
              <Button
                component={RouterLink}
                to="/employees/new"
                variant="contained"
                startIcon={<AddIcon />}
                size="small"
              >
                Add employee
              </Button>
            )}
          </Toolbar>
        </AppBar>

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            px: { xs: 1.5, sm: 2.5, md: 3.5 },
            py: { xs: 2, sm: 2.5, md: 3.5 },
            pb: { xs: 'calc(16px + env(safe-area-inset-bottom))', md: 3.5 },
            maxWidth: 1400,
            width: '100%',
            mx: 'auto',
            overflowX: 'hidden',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
