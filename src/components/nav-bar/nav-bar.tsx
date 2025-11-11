'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { useTheme, alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';

import Iconify from 'src/components/iconify';
import Logo from 'src/components/logo';

// ----------------------------------------------------------------------

const NAV_ITEMS = [
  { title: 'Trang Chủ', path: '/' },
  { title: 'Về Chúng Tôi', path: '/about' },
  { title: 'Dịch Vụ', path: '/services' },
  { title: 'Dự Án', path: '/projects' },
  { title: 'Liên Hệ', path: '/contact' },
];

// ----------------------------------------------------------------------

export default function NavBar() {
  const theme = useTheme();
  const pathname = usePathname();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const renderDesktop = (
    <Stack direction="row" spacing={4}>
      {NAV_ITEMS.map((item) => (
        <Button
          key={item.path}
          component={Link}
          href={item.path}
          color="inherit"
          sx={{
            fontWeight: pathname === item.path ? 600 : 400,
            color: pathname === item.path ? 'primary.main' : 'text.primary',
            '&:hover': {
              color: 'primary.main',
            },
          }}
        >
          {item.title}
        </Button>
      ))}
    </Stack>
  );

  const renderMobile = (
    <IconButton color="inherit" aria-label="open drawer" edge="start" onClick={handleDrawerToggle}>
      <Iconify icon="eva:menu-2-fill" />
    </IconButton>
  );

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: alpha(theme.palette.background.paper, 0.9),
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${alpha(theme.palette.grey[500], 0.08)}`,
        boxShadow: 'none',
        color: 'text.primary',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Logo sx={{ width: 44, height: 44 }} />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                textDecoration: 'none',
                letterSpacing: '-0.02em',
              }}
            >
              TechOutsource
            </Typography>
          </Stack>

          {isMobile ? renderMobile : renderDesktop}

          <Button
            variant="contained"
            size="large"
            component={Link}
            href="/contact"
            sx={{
              ml: 2,
              px: 4,
              py: 1.5,
              borderRadius: 6,
              textTransform: 'none',
              fontWeight: 600,
              boxShadow: `0 4px 16px ${alpha(theme.palette.primary.main, 0.3)}`,
              '&:hover': {
                transform: 'translateY(-1px)',
                boxShadow: `0 6px 24px ${alpha(theme.palette.primary.main, 0.4)}`,
              },
              transition: 'all 0.3s ease-in-out',
            }}
          >
            Bắt Đầu Dự Án
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
