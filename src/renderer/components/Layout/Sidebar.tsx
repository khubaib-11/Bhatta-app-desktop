import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Typography,
} from '@mui/material';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import EngineeringIcon from '@mui/icons-material/Engineering';
import WidgetsIcon from '@mui/icons-material/Widgets';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';

import { Link, useLocation } from 'react-router-dom';

const drawerWidth = 260;

const menuItems = [
  {
    text: 'ڈیش بورڈ',
    sub: 'Dashboard',
    icon: <SpaceDashboardIcon />,
    path: '/',
  },
  {
    text: 'ورکرز',
    sub: 'Workers List',
    icon: <EngineeringIcon />,
    path: '/workers',
  },
  {
    text: 'پیداوار',
    sub: 'Daily Production',
    icon: <WidgetsIcon />,
    path: '/production',
  },
  {
    text: 'فروخت',
    sub: 'Sales & Loading',
    icon: <LocalShippingIcon />,
    path: '/sales',
  },
  {
    text: 'اخراجات',
    sub: 'Expenses',
    icon: <RequestQuoteIcon />,
    path: '/expenses',
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      anchor="left" // Start side (Right in RTL)
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#0f172a',
          color: '#f8fafc',
          borderLeft: '1px solid #1e293b',
        },
      }}
    >
      <Toolbar
        sx={{
          flexDirection: 'column',
          alignItems: 'flex-start',
          pt: 3,
          pb: 2,
          px: 3,
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontFamily: 'Arial', fontWeight: 'bold', color: '#fff' }}
        >
          Bhatta Manager
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: '#3b82f6',
            letterSpacing: 1,
            mt: 0.5,
            fontWeight: 'bold',
          }}
        >
          DADYAL BRANCH
        </Typography>
      </Toolbar>

      <List sx={{ px: 2 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                component={Link}
                to={item.path}
                sx={{
                  borderRadius: '12px',
                  backgroundColor: isActive ? '#2563eb' : 'transparent',
                  color: isActive ? '#ffffff' : '#94a3b8',
                  transition: 'all 0.2s',
                  '&:hover': {
                    backgroundColor: isActive
                      ? '#1d4ed8'
                      : 'rgba(255,255,255,0.05)',
                  },
                  // Flex settings to ensure vertical alignment
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                }}
              >
                {/* Icon */}
                <ListItemIcon
                  sx={{
                    color: isActive ? '#ffffff' : '#64748b',
                    minWidth: 40,
                    display: 'flex',
                    justifyContent: 'center', // Centers the icon itself
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                {/* Text Component - Automatically handles vertical stacking */}
                <ListItemText
                  primary={item.text}
                  secondary={item.sub}
                  sx={{
                    textAlign: 'right', // Aligns text to the right (towards icon in RTL)
                    m: 0,
                  }}
                  primaryTypographyProps={{
                    variant: 'body1',
                    sx: {
                      fontWeight: isActive ? 'bold' : 'normal',
                      fontFamily: 'Noto Nastaliq Urdu, Arial',
                      lineHeight: 1.2, // Tightens Urdu text line height
                    },
                  }}
                  secondaryTypographyProps={{
                    variant: 'caption',
                    sx: {
                      textTransform: 'uppercase',
                      fontSize: '0.65rem',
                      opacity: isActive ? 0.9 : 0.7,
                      color: 'inherit', // Inherits white/grey from parent
                      paddingTop: '8px',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ mt: 'auto', p: 3, opacity: 0.5 }}>
        <Typography
          variant="caption"
          display="block"
          sx={{ textAlign: 'center' }}
        >
          System Ready • v1.0
        </Typography>
      </Box>
    </Drawer>
  );
}
