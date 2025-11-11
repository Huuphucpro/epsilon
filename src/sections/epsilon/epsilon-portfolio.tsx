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
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

const PROJECTS = [
  {
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description:
      'Nền tảng thương mại điện tử hiện đại với microservices architecture, hỗ trợ multi-vendor và payment gateway tích hợp.',
    image: '/assets/images/portfolio/ecommerce.jpg',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    results: ['300% tăng trưởng doanh số', '99.9% uptime', '< 2s load time'],
    color: '#1976d2',
  },
  {
    title: 'Healthcare Management System',
    category: 'Mobile + Web',
    description:
      'Hệ thống quản lý bệnh viện với mobile app cho bác sĩ, web portal cho admin và patient booking system.',
    image: '/assets/images/portfolio/healthcare.jpg',
    technologies: ['React Native', 'Next.js', 'Python', 'MongoDB'],
    results: ['50% giảm thời gian chờ', '24/7 online booking', 'HIPAA compliant'],
    color: '#388e3c',
  },
  {
    title: 'FinTech Analytics Dashboard',
    category: 'Data Analytics',
    description:
      'Real-time dashboard cho phân tích tài chính với AI/ML predictions và automated reporting cho investment firm.',
    image: '/assets/images/portfolio/fintech.jpg',
    technologies: ['Vue.js', 'Python', 'TensorFlow', 'ClickHouse'],
    results: ['Real-time data processing', '95% accuracy predictions', 'Automated reports'],
    color: '#f57c00',
  },
  {
    title: 'Smart City IoT Platform',
    category: 'IoT + Cloud',
    description:
      'Nền tảng IoT cho smart city với sensor network, data analytics và citizen mobile app cho urban management.',
    image: '/assets/images/portfolio/smartcity.jpg',
    technologies: ['Flutter', 'Java', 'Kafka', 'InfluxDB', 'Kubernetes'],
    results: ['10,000+ sensors connected', '30% efficiency improve', 'Real-time monitoring'],
    color: '#7b1fa2',
  },
];

// ----------------------------------------------------------------------

export default function EpsilonPortfolio() {
  const theme = useTheme();

  const renderDescription = (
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
          PORTFOLIO & CASE STUDIES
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
          }}
        >
          Dự Án Tiêu Biểu
          <br />
          <Box component="span" sx={{ color: 'primary.main' }}>
            & Thành Công
          </Box>
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography
          variant="h5"
          sx={{
            color: 'text.secondary',
            fontWeight: 400,
            lineHeight: 1.6,
            maxWidth: 720,
            mx: 'auto',
          }}
        >
          Khám phá những dự án breakthrough mà Epsilon đã thực hiện, từ startup đến enterprise với
          impact và results cụ thể.
        </Typography>
      </m.div>
    </Stack>
  );

  const renderProjects = (
    <Grid container spacing={{ xs: 4, md: 6 }}>
      {PROJECTS.map((project, index) => (
        <Grid key={project.title} xs={12} md={6}>
          <m.div variants={varFade().inUp} transition={{ delay: 0.1 + index * 0.1 }}>
            <Card
              sx={{
                height: '100%',
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 100%)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
                boxShadow: `0 12px 40px ${alpha(theme.palette.grey[900], 0.08)}`,
                borderRadius: 3,
                overflow: 'hidden',
                position: 'relative',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'translateY(-12px)',
                  boxShadow: `0 24px 80px ${alpha(theme.palette.grey[900], 0.12)}`,
                  '& .project-image': {
                    transform: 'scale(1.05)',
                  },
                  '& .project-overlay': {
                    opacity: 0.7,
                  },
                },
              }}
            >
              {/* Project Image/Mockup */}
              <Box
                sx={{
                  position: 'relative',
                  height: 240,
                  background: `linear-gradient(135deg, ${alpha(project.color, 0.1)} 0%, ${alpha(
                    project.color,
                    0.05
                  )} 100%)`,
                  overflow: 'hidden',
                }}
              >
                <Box
                  className="project-overlay"
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `linear-gradient(45deg, ${alpha(project.color, 0.2)} 0%, ${alpha(
                      project.color,
                      0.1
                    )} 100%)`,
                    opacity: 0.3,
                    transition: 'opacity 0.4s ease',
                  }}
                />

                {/* Mock project visual */}
                <Box
                  className="project-image"
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '80%',
                    height: '60%',
                    borderRadius: 2,
                    backgroundColor: alpha(theme.palette.background.paper, 0.9),
                    border: `1px solid ${alpha(theme.palette.grey[300], 0.3)}`,
                    boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.1)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.4s ease',
                  }}
                >
                  <Stack spacing={1} alignItems="center">
                    <Iconify
                      icon={(() => {
                        if (project.category.includes('Mobile')) return 'eva:smartphone-outline';
                        if (project.category.includes('Data')) return 'eva:bar-chart-outline';
                        if (project.category.includes('IoT')) return 'eva:wifi-outline';
                        return 'eva:monitor-outline';
                      })()}
                      width={40}
                      sx={{ color: project.color, opacity: 0.8 }}
                    />
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      {project.category}
                    </Typography>
                  </Stack>
                </Box>

                {/* Category badge */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                  }}
                >
                  <Chip
                    label={project.category}
                    size="small"
                    sx={{
                      backgroundColor: alpha(project.color, 0.1),
                      color: project.color,
                      fontWeight: 600,
                      border: `1px solid ${alpha(project.color, 0.2)}`,
                    }}
                  />
                </Box>
              </Box>

              <CardContent sx={{ p: { xs: 4, md: 5 } }}>
                <Stack spacing={3}>
                  {/* Title */}
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      lineHeight: 1.3,
                    }}
                  >
                    {project.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.7,
                    }}
                  >
                    {project.description}
                  </Typography>

                  {/* Technologies */}
                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {project.technologies.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontSize: '0.75rem',
                          height: 24,
                          '& .MuiChip-label': {
                            px: 1,
                          },
                        }}
                      />
                    ))}
                  </Stack>

                  {/* Results */}
                  <Stack spacing={1.5}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      Key Results:
                    </Typography>
                    {project.results.map((result, resultIndex) => (
                      <Stack key={result} direction="row" alignItems="center" spacing={1.5}>
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: project.color,
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            fontSize: '0.875rem',
                          }}
                        >
                          {result}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </m.div>
        </Grid>
      ))}
    </Grid>
  );

  const renderCTA = (
    <m.div variants={varFade().inUp}>
      <Box sx={{ textAlign: 'center', mt: 8 }}>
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
          Xem Thêm Case Studies
        </Button>
      </Box>
    </m.div>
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
        {renderDescription}

        {renderProjects}

        {renderCTA}
      </Container>
    </Box>
  );
}
