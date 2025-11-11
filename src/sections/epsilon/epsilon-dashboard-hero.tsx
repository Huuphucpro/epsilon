'use client';

import { useState, useEffect } from 'react';
import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
import Chart, { useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

const DASHBOARD_STATS = [
  {
    title: 'Total Projects',
    value: '847',
    trend: '+12.5%',
    color: '#1976d2',
    icon: 'eva:folder-outline',
    change: 'increase',
  },
  {
    title: 'Active Clients',
    value: '156',
    trend: '+8.2%',
    color: '#388e3c',
    icon: 'eva:people-outline',
    change: 'increase',
  },
  {
    title: 'Revenue',
    value: '$1.2M',
    trend: '+15.3%',
    color: '#f57c00',
    icon: 'eva:trending-up-outline',
    change: 'increase',
  },
  {
    title: 'Performance',
    value: '98.5%',
    trend: '+2.1%',
    color: '#7b1fa2',
    icon: 'eva:activity-outline',
    change: 'increase',
  },
];

const REAL_TIME_DATA = [
  { label: 'CPU Usage', value: 67, color: '#1976d2' },
  { label: 'Memory', value: 84, color: '#388e3c' },
  { label: 'Storage', value: 45, color: '#f57c00' },
  { label: 'Network', value: 72, color: '#7b1fa2' },
];

// Chart data for real-time dashboard
const chartData = {
  series: [
    {
      name: 'Revenue',
      data: [31, 40, 28, 51, 42, 109, 100, 120, 95, 85, 110, 125],
    },
    {
      name: 'Projects',
      data: [11, 32, 45, 32, 34, 52, 41, 65, 55, 45, 60, 75],
    },
  ],
  categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

// ----------------------------------------------------------------------

export default function EpsilonDashboardHero() {
  const theme = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeUsers, setActiveUsers] = useState(2847);

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setActiveUsers((prev) => prev + Math.floor(Math.random() * 10 - 5));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const chartOptions = useChart({
    plotOptions: {
      bar: {
        columnWidth: '16%',
      },
    },
    fill: {
      type: 'gradient',
      gradient: {
        colorStops: [
          { offset: 0, color: theme.palette.primary.main, opacity: 1 },
          { offset: 100, color: theme.palette.primary.main, opacity: 0.5 },
        ],
      },
    },
    xaxis: {
      categories: chartData.categories,
    },
    colors: [theme.palette.primary.main, theme.palette.secondary.main],
  });

  const renderDashboardHeader = (
    <m.div variants={varFade().inUp}>
      <Box
        sx={{
          p: 3,
          borderRadius: 2,
          backgroundColor: 'background.paper',
          border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
          boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
          mb: 4,
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={3}
        >
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary', mb: 1 }}>
              Epsilon Dashboard
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              Real-time business intelligence & analytics platform
            </Typography>
          </Box>

          <Stack direction="row" spacing={3} alignItems="center">
            <Stack spacing={0.5} alignItems="center">
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                Active Users
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                {activeUsers.toLocaleString()}
              </Typography>
            </Stack>

            <Divider orientation="vertical" flexItem />

            <Stack spacing={0.5} alignItems="center">
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                Current Time
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, color: 'text.primary', fontFamily: 'monospace' }}
              >
                {currentTime.toLocaleTimeString()}
              </Typography>
            </Stack>

            <Chip
              label="Live"
              size="small"
              color="success"
              sx={{
                fontWeight: 600,
                animation: 'pulse 2s infinite',
                '@keyframes pulse': {
                  '0%': { opacity: 1 },
                  '50%': { opacity: 0.5 },
                  '100%': { opacity: 1 },
                },
              }}
            />
          </Stack>
        </Stack>
      </Box>
    </m.div>
  );

  const renderStatsCards = (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {DASHBOARD_STATS.map((stat, index) => (
        <Grid key={stat.title} xs={12} sm={6} md={3}>
          <m.div variants={varFade().inUp} transition={{ delay: 0.1 + index * 0.1 }}>
            <Card
              sx={{
                p: 3,
                background: `linear-gradient(135deg, ${alpha(stat.color, 0.08)} 0%, ${alpha(
                  stat.color,
                  0.02
                )} 100%)`,
                border: `1px solid ${alpha(stat.color, 0.12)}`,
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: `0 12px 32px ${alpha(stat.color, 0.16)}`,
                },
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: -20,
                  right: -20,
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: alpha(stat.color, 0.05),
                }}
              />

              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 1.5,
                      backgroundColor: alpha(stat.color, 0.12),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Iconify icon={stat.icon} width={24} sx={{ color: stat.color }} />
                  </Box>

                  <Chip
                    label={stat.trend}
                    size="small"
                    color={stat.change === 'increase' ? 'success' : 'error'}
                    sx={{ fontWeight: 600 }}
                  />
                </Stack>

                <Stack spacing={0.5}>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {stat.title}
                  </Typography>
                </Stack>
              </Stack>
            </Card>
          </m.div>
        </Grid>
      ))}
    </Grid>
  );

  const renderMainChart = (
    <m.div variants={varFade().inUp}>
      <Card
        sx={{
          p: 3,
          backgroundColor: 'background.paper',
          border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
          boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
          mb: 4,
        }}
      >
        <Stack spacing={3}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
              Performance Analytics
            </Typography>
            <Stack direction="row" spacing={1}>
              {['1D', '1W', '1M', '1Y'].map((period) => (
                <Chip
                  key={period}
                  label={period}
                  size="small"
                  variant={period === '1M' ? 'filled' : 'outlined'}
                  color={period === '1M' ? 'primary' : 'default'}
                  sx={{ minWidth: 40 }}
                />
              ))}
            </Stack>
          </Stack>

          <Box sx={{ height: 320 }}>
            <Chart type="area" series={chartData.series} options={chartOptions} height="100%" />
          </Box>
        </Stack>
      </Card>
    </m.div>
  );

  const renderSystemMetrics = (
    <m.div variants={varFade().inUp}>
      <Card
        sx={{
          p: 3,
          backgroundColor: 'background.paper',
          border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
          boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', mb: 3 }}>
          System Performance
        </Typography>

        <Stack spacing={3}>
          {REAL_TIME_DATA.map((item, index) => (
            <Box key={item.label}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 1 }}
              >
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  {item.label}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {item.value}%
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={item.value}
                sx={{
                  height: 8,
                  borderRadius: 1,
                  backgroundColor: alpha(item.color, 0.12),
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: item.color,
                    borderRadius: 1,
                  },
                }}
              />
            </Box>
          ))}
        </Stack>
      </Card>
    </m.div>
  );

  return (
    <Box
      sx={{
        pt: { xs: 20, md: 28 },
        pb: { xs: 16, md: 24 },
        backgroundColor: alpha(theme.palette.grey[100], 0.4),
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(ellipse at top left, ${alpha(
              theme.palette.primary.main,
              0.03
            )} 0%, transparent 50%),
            radial-gradient(ellipse at bottom right, ${alpha(
              theme.palette.secondary.main,
              0.03
            )} 0%, transparent 50%)
          `,
          zIndex: 0,
        },
      }}
    >
      <Container component={MotionViewport} maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {renderDashboardHeader}

        {renderStatsCards}

        <Grid container spacing={4}>
          <Grid xs={12} md={8}>
            {renderMainChart}
          </Grid>

          <Grid xs={12} md={4}>
            {renderSystemMetrics}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
