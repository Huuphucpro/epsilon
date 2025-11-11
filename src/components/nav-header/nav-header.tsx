'use client';

import { useState } from 'react';
import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
// components
import Iconify from 'src/components/iconify';
import { LanguageSwitcher } from 'src/components/language-switcher';
// locales
import { useLocales } from 'src/locales';
// routes
import { useRouter, usePathname } from 'next/navigation';

// ----------------------------------------------------------------------

// Move NAV_ITEMS inside component to use translate

// ----------------------------------------------------------------------

export default function NavHeader() {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLocales();

  const NAV_ITEMS = [
    { label: t('nav.home'), href: '/', icon: 'eva:home-outline' },
    { label: t('nav.about'), href: '/about', icon: 'eva:info-outline' },
    { label: t('nav.services'), href: '/services', icon: 'eva:cube-outline' },
    { label: t('nav.portfolio'), href: '/projects', icon: 'eva:folder-outline' },
    { label: t('nav.contact'), href: '/contact', icon: 'eva:message-circle-outline' },
  ];

  const handleNavigation = (href: string) => {
    router.push(href);
    setMobileOpen(false);
  };

  const renderLogo = (
    <m.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.24)}`,
          }}
        >
          <Typography variant="h6" sx={{ color: 'white', fontWeight: 800 }}>
            E
          </Typography>
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            display: { xs: 'none', sm: 'block' },
          }}
        >
          Epsilon
        </Typography>
      </Stack>
    </m.div>
  );

  const renderDesktopNav = (
    <Stack direction="row" spacing={1}>
      {NAV_ITEMS.map((item, index) => (
        <m.div
          key={item.href}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
        >
          <Button
            variant={pathname === item.href ? 'contained' : 'text'}
            onClick={() => handleNavigation(item.href)}
            startIcon={<Iconify icon={item.icon} />}
            sx={{
              color: pathname === item.href ? 'white' : 'text.primary',
              fontWeight: 600,
              px: 2,
              py: 1,
              borderRadius: 2,
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor:
                  pathname === item.href
                    ? theme.palette.primary.dark
                    : alpha(theme.palette.primary.main, 0.08),
                transform: 'translateY(-2px)',
              },
            }}
          >
            {item.label}
          </Button>
        </m.div>
      ))}
    </Stack>
  );

  const renderMobileNav = (
    <Drawer
      anchor="right"
      open={mobileOpen}
      onClose={() => setMobileOpen(false)}
      PaperProps={{
        sx: {
          width: 280,
          background: `linear-gradient(135deg, ${alpha(
            theme.palette.background.default,
            0.95
          )} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
          backdropFilter: 'blur(20px)',
        },
      }}
    >
      <Box sx={{ p: 3 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
          {renderLogo}
          <IconButton onClick={() => setMobileOpen(false)}>
            <Iconify icon="eva:close-outline" />
          </IconButton>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        <List>
          {NAV_ITEMS.map((item) => (
            <ListItem
              key={item.href}
              onClick={() => handleNavigation(item.href)}
              sx={{
                borderRadius: 2,
                mb: 1,
                backgroundColor:
                  pathname === item.href ? alpha(theme.palette.primary.main, 0.12) : 'transparent',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                },
                cursor: 'pointer',
              }}
            >
              <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>
                <Iconify
                  icon={item.icon}
                  sx={{
                    color: pathname === item.href ? 'primary.main' : 'text.secondary',
                    width: 24,
                    height: 24,
                  }}
                />
              </Box>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: pathname === item.href ? 700 : 500,
                  color: pathname === item.href ? 'primary.main' : 'text.primary',
                }}
              />
            </ListItem>
          ))}
        </List>

        <Box sx={{ mt: 'auto', pt: 3 }}>
          <Button
            variant="contained"
            fullWidth
            size="large"
            startIcon={<Iconify icon="eva:phone-outline" />}
            onClick={() => handleNavigation('/contact')}
            sx={{
              py: 1.5,
              borderRadius: 2,
              fontWeight: 600,
            }}
          >
            {t('nav.contactNow')}
          </Button>
        </Box>
      </Box>
    </Drawer>
  );

  const renderActions = (
    <Stack direction="row" alignItems="center" spacing={2}>
      {/* Language Switcher */}
      <m.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <LanguageSwitcher />
      </m.div>

      <m.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Button
          variant="contained"
          size="large"
          startIcon={<Iconify icon="eva:phone-outline" />}
          onClick={() => handleNavigation('/contact')}
          sx={{
            display: { xs: 'none', md: 'flex' },
            borderRadius: 2,
            fontWeight: 600,
            px: 3,
            py: 1.5,
            boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.24)}`,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: `0 12px 32px ${alpha(theme.palette.primary.main, 0.32)}`,
            },
          }}
        >
          {t('nav.contactNow')}
        </Button>
      </m.div>

      <IconButton
        onClick={() => setMobileOpen(true)}
        sx={{
          display: { xs: 'flex', md: 'none' },
          color: 'text.primary',
        }}
      >
        <Iconify icon="eva:menu-2-outline" />
      </IconButton>
    </Stack>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: alpha(theme.palette.background.default, 0.8),
          backdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${alpha(theme.palette.grey[300], 0.12)}`,
          boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ py: 1 }}>
            <Box sx={{ flexGrow: 1 }}>{renderLogo}</Box>

            <Box sx={{ display: { xs: 'none', md: 'block' }, mr: 4 }}>{renderDesktopNav}</Box>

            {renderActions}
          </Toolbar>
        </Container>
      </AppBar>

      {renderMobileNav}

      {/* Spacer for fixed header */}
      <Toolbar />
    </>
  );
}
