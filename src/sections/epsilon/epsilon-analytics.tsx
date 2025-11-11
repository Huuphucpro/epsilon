'use client';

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
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useState } from 'react';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
import Chart, { useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

// Donut Chart Data
const donutData = {
  series: [44, 55, 13, 43],
  labels: ['Web Development', 'Mobile Apps', 'Cloud Solutions', 'AI/ML'],
  colors: ['#1976d2', '#388e3c', '#f57c00', '#7b1fa2'],
};

// Bar Chart Data
const barData = {
  series: [
    {
      name: 'Q1 2024',
      data: [400, 430, 448, 470, 540],
    },
    {
      name: 'Q2 2024',
      data: [320, 350, 390, 420, 490],
    },
  ],
  categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
};

// Radial Chart Data
const radialData = {
  series: [76, 67, 61, 90],
  labels: ['Performance', 'Quality', 'Efficiency', 'Innovation'],
};

// Area Chart Data
const areaData = {
  series: [
    {
      name: 'Revenue Growth',
      data: [31, 40, 28, 51, 42, 109, 100, 120, 95, 85, 110, 125],
    },
    {
      name: 'Client Acquisition',
      data: [11, 32, 45, 32, 34, 52, 41, 65, 55, 45, 60, 75],
    },
  ],
  categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

// Timeline Performance Data
const timelineData = {
  series: [
    {
      name: 'System Performance',
      data: [88, 92, 85, 95, 88, 96, 89, 94, 91, 93, 90, 94],
    },
    {
      name: 'Response Time',
      data: [92, 87, 91, 88, 94, 89, 95, 90, 92, 88, 93, 91],
    },
  ],
  categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

// Goals vs Actuals Data
const goalsData = {
  series: [
    {
      name: 'Goals',
      data: [2800, 3200, 3800, 4200, 4800],
    },
    {
      name: 'Actuals',
      data: [3100, 3400, 3700, 4500, 5100],
    },
  ],
  categories: ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023', 'Q1 2024'],
};

// Customer Trends Data
const customerData = {
  series: [
    {
      name: 'New Customers',
      data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
    },
    {
      name: 'Returning Customers',
      data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
    },
  ],
  categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
};

const PERFORMANCE_METRICS = [
  { label: 'Website Performance', value: 94, icon: 'eva:flash-outline', color: '#1976d2' },
  { label: 'User Experience', value: 87, icon: 'eva:heart-outline', color: '#388e3c' },
  { label: 'Code Quality', value: 92, icon: 'eva:code-outline', color: '#f57c00' },
  { label: 'Security Score', value: 98, icon: 'eva:shield-outline', color: '#7b1fa2' },
];

const TRAFFIC_SOURCES = [
  { source: 'Direct', visitors: '45,234', percentage: 45, color: '#1976d2' },
  { source: 'Organic Search', visitors: '32,156', percentage: 32, color: '#388e3c' },
  { source: 'Social Media', visitors: '18,789', percentage: 18, color: '#f57c00' },
  { source: 'Referrals', visitors: '5,821', percentage: 5, color: '#7b1fa2' },
];

// ----------------------------------------------------------------------

export default function EpsilonAnalytics() {
  const theme = useTheme();
  const [currentTab, setCurrentTab] = useState(0);

  const donutOptions = useChart({
    labels: donutData.labels,
    colors: donutData.colors,
    legend: { position: 'bottom' },
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
        },
      },
    },
  });

  const barOptions = useChart({
    xaxis: {
      categories: barData.categories,
    },
    colors: [theme.palette.primary.main, theme.palette.secondary.main],
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: '60%',
      },
    },
  });

  const radialOptions = useChart({
    labels: radialData.labels,
    colors: ['#1976d2', '#388e3c', '#f57c00', '#7b1fa2'],
    plotOptions: {
      radialBar: {
        hollow: {
          size: '45%',
        },
        dataLabels: {
          name: {
            fontSize: '14px',
          },
          value: {
            fontSize: '16px',
            fontWeight: 700,
          },
        },
      },
    },
  });

  const areaOptions = useChart({
    xaxis: {
      categories: areaData.categories,
    },
    colors: [theme.palette.primary.main, theme.palette.secondary.main],
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'light',
        type: 'vertical',
        shadeIntensity: 0.5,
        gradientToColors: [theme.palette.primary.light, theme.palette.secondary.light],
        inverseColors: false,
        opacityFrom: 0.8,
        opacityTo: 0.2,
      },
    },
  });

  const timelineOptions = useChart({
    xaxis: {
      categories: timelineData.categories,
    },
    colors: [theme.palette.primary.main, theme.palette.error.main],
    stroke: {
      width: 3,
      curve: 'smooth',
    },
    markers: {
      size: 4,
    },
  });

  const goalsOptions = useChart({
    xaxis: {
      categories: goalsData.categories,
    },
    colors: [theme.palette.info.main, theme.palette.success.main],
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: '60%',
      },
    },
  });

  const customerOptions = useChart({
    xaxis: {
      categories: customerData.categories,
    },
    colors: [theme.palette.warning.main, theme.palette.info.main],
    stroke: {
      width: [0, 3],
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: '50%',
      },
    },
    fill: {
      type: ['solid', 'gradient'],
      gradient: {
        type: 'vertical',
        shadeIntensity: 0.5,
        gradientToColors: [theme.palette.info.light],
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 0.6,
      },
    },
  });

  const renderHeader = (
    <Stack spacing={5} sx={{ textAlign: 'center', mb: { xs: 12, md: 16 } }}>
      <m.div variants={varFade().inUp}>
        <Typography
          variant="overline"
          sx={{
            color: 'primary.main',
            fontWeight: 700,
            fontSize: '0.875rem',
            letterSpacing: 1.5,
          }}
        >
          ANALYTICS & INSIGHTS
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            fontSize: { xs: '2rem', md: '3rem' },
            lineHeight: 1.3,
            color: 'text.primary',
            mb: 3,
          }}
        >
          Data-Driven
          <br />
          <Box component="span" sx={{ color: 'primary.main' }}>
            Business Intelligence
          </Box>
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Tabs
          value={currentTab}
          onChange={(event, newValue) => setCurrentTab(newValue)}
          sx={{
            '& .MuiTab-root': {
              fontWeight: 600,
              minWidth: 120,
            },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Performance" />
          <Tab label="Traffic" />
          <Tab label="Revenue" />
        </Tabs>
      </m.div>
    </Stack>
  );

  const renderMainCharts = (
    <Grid container spacing={{ xs: 4, md: 6 }} sx={{ mb: 6 }}>
      <Grid xs={12} md={6}>
        <m.div variants={varFade().inUp}>
          <Card
            sx={{
              p: 4,
              height: 400,
              backgroundColor: 'background.paper',
              border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
            }}
          >
            <Stack spacing={3} sx={{ height: '100%' }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Project Distribution
              </Typography>
              <Box sx={{ flexGrow: 1 }}>
                <Chart
                  type="donut"
                  series={donutData.series}
                  options={donutOptions}
                  height="100%"
                />
              </Box>
            </Stack>
          </Card>
        </m.div>
      </Grid>

      <Grid xs={12} md={6}>
        <m.div variants={varFade().inUp} transition={{ delay: 0.1 }}>
          <Card
            sx={{
              p: 4,
              height: 400,
              backgroundColor: 'background.paper',
              border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
            }}
          >
            <Stack spacing={3} sx={{ height: '100%' }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Quarterly Growth
              </Typography>
              <Box sx={{ flexGrow: 1 }}>
                <Chart type="bar" series={barData.series} options={barOptions} height="100%" />
              </Box>
            </Stack>
          </Card>
        </m.div>
      </Grid>
    </Grid>
  );

  const renderPerformanceMetrics = (
    <m.div variants={varFade().inUp}>
      <Card
        sx={{
          p: 4,
          backgroundColor: 'background.paper',
          border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
          boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
          mb: 6,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary', mb: 4 }}>
          Performance Metrics
        </Typography>

        <Grid container spacing={4}>
          {PERFORMANCE_METRICS.map((metric, index) => (
            <Grid key={metric.label} xs={12} sm={6} md={3}>
              <Stack spacing={2} alignItems="center" sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: 2,
                    backgroundColor: alpha(metric.color, 0.08),
                    border: `1px solid ${alpha(metric.color, 0.16)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Iconify icon={metric.icon} width={32} sx={{ color: metric.color }} />
                </Box>

                <Stack spacing={1} alignItems="center">
                  <Typography variant="h4" sx={{ fontWeight: 800, color: metric.color }}>
                    {metric.value}%
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {metric.label}
                  </Typography>
                </Stack>

                <LinearProgress
                  variant="determinate"
                  value={metric.value}
                  sx={{
                    width: '100%',
                    height: 8,
                    borderRadius: 1,
                    backgroundColor: alpha(metric.color, 0.12),
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: metric.color,
                      borderRadius: 1,
                    },
                  }}
                />
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Card>
    </m.div>
  );

  const renderAdditionalCharts = (
    <Grid container spacing={{ xs: 4, md: 6 }} sx={{ mb: 6 }}>
      <Grid xs={12} md={6}>
        <m.div variants={varFade().inUp}>
          <Card
            sx={{
              p: 4,
              height: 400,
              backgroundColor: 'background.paper',
              border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
            }}
          >
            <Stack spacing={3} sx={{ height: '100%' }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Timeline Performance
              </Typography>
              <Box sx={{ flexGrow: 1 }}>
                <Chart
                  type="line"
                  series={timelineData.series}
                  options={timelineOptions}
                  height="100%"
                />
              </Box>
            </Stack>
          </Card>
        </m.div>
      </Grid>

      <Grid xs={12} md={6}>
        <m.div variants={varFade().inUp} transition={{ delay: 0.1 }}>
          <Card
            sx={{
              p: 4,
              height: 400,
              backgroundColor: 'background.paper',
              border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
            }}
          >
            <Stack spacing={3} sx={{ height: '100%' }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Goals vs Actuals
              </Typography>
              <Box sx={{ flexGrow: 1 }}>
                <Chart type="bar" series={goalsData.series} options={goalsOptions} height="100%" />
              </Box>
            </Stack>
          </Card>
        </m.div>
      </Grid>

      <Grid xs={12}>
        <m.div variants={varFade().inUp} transition={{ delay: 0.2 }}>
          <Card
            sx={{
              p: 4,
              height: 400,
              backgroundColor: 'background.paper',
              border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
            }}
          >
            <Stack spacing={3} sx={{ height: '100%' }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                Customer Trends Analysis
              </Typography>
              <Box sx={{ flexGrow: 1 }}>
                <Chart
                  type="line"
                  series={customerData.series}
                  options={customerOptions}
                  height="100%"
                />
              </Box>
            </Stack>
          </Card>
        </m.div>
      </Grid>
    </Grid>
  );

  const renderAdvancedCharts = (
    <Grid container spacing={{ xs: 4, md: 6 }}>
      <Grid xs={12} md={8}>
        <m.div variants={varFade().inUp}>
          <Card
            sx={{
              p: 4,
              height: 480,
              backgroundColor: 'background.paper',
              border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
            }}
          >
            <Stack spacing={3} sx={{ height: '100%' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  Revenue & Growth Analysis
                </Typography>
                <Stack direction="row" spacing={1}>
                  {['YTD', 'Q1', 'Q2', 'Q3', 'Q4'].map((period) => (
                    <Chip
                      key={period}
                      label={period}
                      size="small"
                      variant={period === 'YTD' ? 'filled' : 'outlined'}
                      color={period === 'YTD' ? 'primary' : 'default'}
                    />
                  ))}
                </Stack>
              </Stack>
              <Box sx={{ flexGrow: 1 }}>
                <Chart type="area" series={areaData.series} options={areaOptions} height="100%" />
              </Box>
            </Stack>
          </Card>
        </m.div>
      </Grid>

      <Grid xs={12} md={4}>
        <Stack spacing={4}>
          <m.div variants={varFade().inUp} transition={{ delay: 0.1 }}>
            <Card
              sx={{
                p: 4,
                height: 280,
                backgroundColor: 'background.paper',
                border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
                boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
              }}
            >
              <Stack spacing={3} sx={{ height: '100%' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  KPI Scores
                </Typography>
                <Box sx={{ flexGrow: 1 }}>
                  <Chart
                    type="radialBar"
                    series={radialData.series}
                    options={radialOptions}
                    height="100%"
                  />
                </Box>
              </Stack>
            </Card>
          </m.div>

          <m.div variants={varFade().inUp} transition={{ delay: 0.2 }}>
            <Card
              sx={{
                p: 4,
                backgroundColor: 'background.paper',
                border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
                boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', mb: 3 }}>
                Traffic Sources
              </Typography>

              <Stack spacing={2}>
                {TRAFFIC_SOURCES.map((source, index) => (
                  <Stack key={source.source} spacing={1}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                        {source.source}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {source.visitors}
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={source.percentage}
                      sx={{
                        height: 6,
                        borderRadius: 1,
                        backgroundColor: alpha(source.color, 0.12),
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: source.color,
                          borderRadius: 1,
                        },
                      }}
                    />
                  </Stack>
                ))}
              </Stack>
            </Card>
          </m.div>
        </Stack>
      </Grid>
    </Grid>
  );

  return (
    <Box
      sx={{
        py: { xs: 20, md: 32 },
        backgroundColor: 'background.paper',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container component={MotionViewport} maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {renderHeader}

        {renderMainCharts}

        {renderPerformanceMetrics}

        {renderAdditionalCharts}

        {renderAdvancedCharts}
      </Container>
    </Box>
  );
}
