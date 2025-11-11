'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
import Logo from 'src/components/logo';

// ----------------------------------------------------------------------

export default function EpsilonHero() {
  const theme = useTheme();

  const renderDescription = (
    <Stack spacing={{ xs: 4, md: 6 }} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
      <m.div variants={varFade().inUp}>
        <Typography
          variant="h1"
          sx={{
            fontWeight: 800,
            fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
            lineHeight: 1.2,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            mb: 2,
          }}
        >
          Transforming Ideas
          <br />
          Into Digital Excellence
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography
          variant="h5"
          sx={{
            color: 'text.secondary',
            fontWeight: 400,
            lineHeight: 1.6,
            maxWidth: 600,
            mx: { xs: 'auto', md: 'unset' },
          }}
        >
          Epsilon delivers cutting-edge technology solutions that drive business growth through
          custom software development, digital transformation, and technical excellence.
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ justifyContent: { xs: 'center', md: 'flex-start' } }}
        >
          <Button
            variant="contained"
            size="large"
            endIcon={<Iconify icon="eva:arrow-forward-fill" />}
            sx={{
              py: 1.5,
              px: 4,
              fontSize: '1.1rem',
              fontWeight: 600,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.24)}`,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: `0 16px 48px ${alpha(theme.palette.primary.main, 0.32)}`,
              },
            }}
          >
            Bắt Đầu Dự Án
          </Button>

          <Button
            variant="outlined"
            size="large"
            startIcon={<Iconify icon="eva:play-circle-outline" />}
            sx={{
              py: 1.5,
              px: 4,
              fontSize: '1.1rem',
              fontWeight: 600,
              borderWidth: 2,
              '&:hover': {
                borderWidth: 2,
                transform: 'translateY(-2px)',
                boxShadow: `0 8px 24px ${alpha(theme.palette.grey[900], 0.16)}`,
              },
            }}
          >
            Xem Portfolio
          </Button>
        </Stack>
      </m.div>

      {/* Key Stats */}
      <m.div variants={varFade().inUp}>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {[
            { value: '100+', label: 'Dự Án Thành Công', icon: 'eva:checkmark-circle-2-outline' },
            { value: '5+', label: 'Năm Kinh Nghiệm', icon: 'eva:award-outline' },
            { value: '98%', label: 'Hài Lòng Khách Hàng', icon: 'eva:heart-outline' },
            { value: '24/7', label: 'Hỗ Trợ Kỹ Thuật', icon: 'eva:headphones-outline' },
          ].map((stat, index) => (
            <Grid key={stat.label} xs={6} sm={3}>
              <m.div variants={varFade().inUp} transition={{ delay: 0.2 + index * 0.1 }}>
                <Stack
                  spacing={1}
                  alignItems="center"
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: alpha(theme.palette.grey[50], 0.6),
                    border: `1px solid ${alpha(theme.palette.grey[300], 0.3)}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: `0 12px 24px ${alpha(theme.palette.grey[900], 0.08)}`,
                    },
                  }}
                >
                  <Iconify icon={stat.icon} width={24} sx={{ color: 'primary.main', mb: 0.5 }} />
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1 }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', textAlign: 'center', fontSize: '0.75rem' }}
                  >
                    {stat.label}
                  </Typography>
                </Stack>
              </m.div>
            </Grid>
          ))}
        </Grid>
      </m.div>
    </Stack>
  );

  const renderVisual = (
    <m.div variants={varFade().inRight}>
      <Box
        sx={{
          position: 'relative',
          height: { xs: 400, md: 600 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Main Dashboard Mockup */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <m.div
            variants={varFade().inUp}
            transition={{ delay: 0.2 }}
            style={{
              position: 'relative',
              width: '90%',
              maxWidth: 420,
              height: '85%',
              borderRadius: 20,
              background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${alpha(
                theme.palette.grey[50],
                0.9
              )} 100%)`,
              border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
              boxShadow: `0 24px 80px ${alpha(theme.palette.grey[900], 0.12)}`,
              overflow: 'hidden',
            }}
          >
            {/* Dashboard Header */}
            <Box
              sx={{
                p: 3,
                borderBottom: `1px solid ${alpha(theme.palette.grey[300], 0.15)}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: `linear-gradient(90deg, ${alpha(
                  theme.palette.primary.main,
                  0.02
                )} 0%, ${alpha(theme.palette.secondary.main, 0.02)} 100%)`,
              }}
            >
              <Logo sx={{ width: 36, height: 36 }} />

              <Stack direction="row" spacing={1}>
                {[...Array(3)].map((_, i) => {
                  const getColor = () => {
                    if (i === 0) return '#ff5f57';
                    if (i === 1) return '#ffbd2e';
                    return '#28ca42';
                  };

                  return (
                    <Box
                      key={i}
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        backgroundColor: getColor(),
                      }}
                    />
                  );
                })}
              </Stack>
            </Box>

            {/* Dashboard Content */}
            <Box sx={{ p: 3, height: 'calc(100% - 80px)', overflow: 'hidden' }}>
              <Stack spacing={3}>
                {/* Charts Row */}
                <Grid container spacing={2}>
                  {[...Array(2)].map((_, i) => (
                    <Grid key={i} xs={6}>
                      <Box
                        sx={{
                          height: 80,
                          borderRadius: 2,
                          background: `linear-gradient(135deg, ${alpha(
                            theme.palette.primary.main,
                            0.08
                          )} 0%, ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Iconify
                          icon={i === 0 ? 'eva:trending-up-outline' : 'eva:pie-chart-outline'}
                          width={32}
                          sx={{ color: 'primary.main', opacity: 0.7 }}
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                {/* Main Chart */}
                <Box
                  sx={{
                    height: 120,
                    borderRadius: 2,
                    background: `linear-gradient(135deg, ${alpha(
                      theme.palette.secondary.main,
                      0.05
                    )} 0%, ${alpha(theme.palette.primary.main, 0.05)} 100%)`,
                    border: `1px solid ${alpha(theme.palette.secondary.main, 0.1)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Iconify
                    icon="eva:bar-chart-outline"
                    width={48}
                    sx={{ color: 'secondary.main', opacity: 0.6 }}
                  />
                </Box>

                {/* Data Rows */}
                <Stack spacing={1.5}>
                  {[...Array(3)].map((_, i) => (
                    <Box
                      key={i}
                      sx={{
                        height: 20,
                        borderRadius: 1,
                        backgroundColor: alpha(theme.palette.grey[200], 0.6),
                        width: `${85 - i * 15}%`,
                      }}
                    />
                  ))}
                </Stack>
              </Stack>
            </Box>
          </m.div>

          {/* Floating Elements */}
          {[
            { icon: 'eva:shield-check-outline', position: { top: '15%', left: '8%' }, delay: 0.6 },
            { icon: 'eva:flash-outline', position: { top: '25%', right: '5%' }, delay: 0.8 },
            { icon: 'eva:code-outline', position: { bottom: '25%', left: '5%' }, delay: 1.0 },
            { icon: 'eva:star-outline', position: { bottom: '15%', right: '8%' }, delay: 1.2 },
          ].map((item, index) => (
            <m.div
              key={index}
              variants={varFade().in}
              transition={{ delay: item.delay }}
              style={{
                position: 'absolute',
                ...item.position,
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  backgroundColor: alpha(theme.palette.background.paper, 0.95),
                  border: `1px solid ${alpha(theme.palette.grey[300], 0.3)}`,
                  boxShadow: `0 12px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <Iconify
                  icon={item.icon}
                  width={24}
                  sx={{
                    color: index % 2 === 0 ? 'primary.main' : 'secondary.main',
                    opacity: 0.8,
                  }}
                />
              </Box>
            </m.div>
          ))}
        </Box>
      </Box>
    </m.div>
  );

  return (
    <Box
      sx={{
        pt: { xs: 20, md: 28 },
        pb: { xs: 16, md: 24 },
        backgroundColor: 'background.paper',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          width: '60%',
          height: '100%',
          background: `radial-gradient(ellipse at center, ${alpha(
            theme.palette.primary.main,
            0.03
          )} 0%, transparent 50%)`,
          zIndex: 0,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '40%',
          height: '60%',
          background: `radial-gradient(ellipse at center, ${alpha(
            theme.palette.secondary.main,
            0.02
          )} 0%, transparent 50%)`,
          zIndex: 0,
        },
      }}
    >
      <Container component={MotionViewport} maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 8, md: 12 }} alignItems="center">
          <Grid xs={12} md={6}>
            {renderDescription}
          </Grid>

          <Grid xs={12} md={6}>
            {renderVisual}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
