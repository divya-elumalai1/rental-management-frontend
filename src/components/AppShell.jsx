import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import {
  AppBar,
  Box,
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
import { useState } from 'react'

const drawerWidth = 248

function Navigation({ onNavigate }) {
  return (
    <Box sx={{ px: 2, py: 2 }}>
      <Typography variant="overline" color="text.secondary" sx={{ px: 2 }}>
        Workspace
      </Typography>
      <List>
        <ListItemButton selected onClick={onNavigate}>
          <ListItemIcon><DashboardRoundedIcon color="primary" /></ListItemIcon>
          <ListItemText primary="Overview" />
        </ListItemButton>
        <ListItemButton onClick={onNavigate}>
          <ListItemIcon><ApartmentRoundedIcon /></ListItemIcon>
          <ListItemText primary="Houses" />
        </ListItemButton>
      </List>
    </Box>
  )
}

function AppShell({ children, onNavigate }) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [mobileOpen, setMobileOpen] = useState(false)

  function closeMobileDrawer() {
    setMobileOpen(false)
    onNavigate?.()
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        color="inherit"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          borderBottom: '1px solid',
          borderColor: 'divider',
          backgroundColor: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              edge="start"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              sx={{ mr: 1 }}
            >
              <MenuRoundedIcon />
            </IconButton>
          )}
          <Typography variant="h6" fontWeight={800} color="primary.dark">
            Sapthagiri Rentals
          </Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" aria-label="Primary navigation">
        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={isMobile ? mobileOpen : true}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              borderRight: '1px solid',
              borderColor: 'divider',
            },
          }}
        >
          <Toolbar>
            <Typography variant="h6" fontWeight={800}>Rental Manager</Typography>
          </Toolbar>
          <Navigation onNavigate={closeMobileDrawer} />
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  )
}

export default AppShell
