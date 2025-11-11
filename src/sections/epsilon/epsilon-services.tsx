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
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

const SERVICES = [
  {
    title: 'Web Development',
    description:
      'Ứng dụng web hiện đại, responsive và tối ưu hiệu suất với React, Next.js, và các công nghệ tiên tiến.',
    icon: 'eva:code-outline',
    color: '#1976d2',
    features: ['React/Next.js', 'TypeScript', 'Responsive Design', 'SEO Optimize'],
  },
  {
    title: 'Mobile Apps',
    description: 'Ứng dụng di động native và cross-platform với trải nghiệm người dùng tuyệt vời.',
    icon: 'eva:smartphone-outline',
    color: '#9c27b0',
    features: ['React Native', 'Flutter', 'iOS/Android', 'App Store Deploy'],
  },
  {
    title: 'Cloud Solutions',
    description:
      'Giải pháp đám mây scalable với AWS, Azure, và Google Cloud để tối ưu hóa hiệu suất.',
    icon: 'eva:cloud-outline',
    color: '#f57c00',
    features: ['AWS/Azure', 'Microservices', 'DevOps', 'Auto Scaling'],
  },
  {
    title: 'AI & Machine Learning',
    description: 'Tích hợp AI và ML để tự động hóa quy trình và tối ưu hóa business intelligence.',
    icon: 'eva:bulb-outline',
    color: '#4caf50',
    features: ['TensorFlow', 'Computer Vision', 'NLP', 'Data Analytics'],
  },
  {
    title: 'DevOps & CI/CD',
    description: 'Automation deployment và continuous integration để tăng tốc độ phát triển.',
    icon: 'eva:settings-outline',
    color: '#ff5722',
    features: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions'],
  },
  {
    title: 'Technical Consulting',
    description: 'Tư vấn chiến lược công nghệ và architecture để scale business hiệu quả.',
    icon: 'eva:people-outline',
    color: '#795548',
    features: ['System Design', 'Code Review', 'Tech Strategy', 'Team Training'],
  },
];

// ----------------------------------------------------------------------

export default function EpsilonServices() {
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
          DỊCH VỤ CỦA CHÚNG TÔI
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
          Giải Pháp Công Nghệ
          <br />
          <Box component="span" sx={{ color: 'primary.main' }}>
            Toàn Diện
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
          Epsilon cung cấp đầy đủ các dịch vụ từ thiết kế đến triển khai, giúp doanh nghiệp chuyển
          đổi số thành công và bền vững.
        </Typography>
      </m.div>
    </Stack>
  );

  const renderServices = (
    <Grid container spacing={{ xs: 4, md: 6 }}>
      {SERVICES.map((service, index) => (
        <Grid key={service.title} xs={12} sm={6} md={4}>
          <m.div variants={varFade().inUp} transition={{ delay: 0.1 + index * 0.1 }}>
            <Card
              sx={{
                height: '100%',
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 100%)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
                boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
                borderRadius: 3,
                overflow: 'hidden',
                position: 'relative',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'translateY(-12px)',
                  boxShadow: `0 20px 64px ${alpha(theme.palette.grey[900], 0.12)}`,
                  '& .service-icon': {
                    transform: 'scale(1.1) rotate(5deg)',
                    color: service.color,
                  },
                  '& .service-bg': {
                    opacity: 0.05,
                  },
                },
              }}
            >
              {/* Background Pattern */}
              <Box
                className="service-bg"
                sx={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 120,
                  height: 120,
                  opacity: 0.02,
                  transition: 'opacity 0.4s ease',
                  background: `radial-gradient(circle, ${service.color} 0%, transparent 70%)`,
                }}
              />

              <CardContent
                sx={{
                  p: { xs: 4, md: 5 },
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Stack spacing={4} sx={{ height: '100%' }}>
                  {/* Icon */}
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: 2.5,
                      background: `linear-gradient(135deg, ${alpha(service.color, 0.1)} 0%, ${alpha(
                        service.color,
                        0.05
                      )} 100%)`,
                      border: `1px solid ${alpha(service.color, 0.15)}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 1,
                    }}
                  >
                    <Iconify
                      icon={service.icon}
                      width={36}
                      className="service-icon"
                      sx={{
                        color: service.color,
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                  </Box>

                  {/* Content */}
                  <Stack spacing={2} sx={{ flexGrow: 1 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: 'text.primary',
                        lineHeight: 1.3,
                      }}
                    >
                      {service.title}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        color: 'text.secondary',
                        lineHeight: 1.7,
                        flexGrow: 1,
                      }}
                    >
                      {service.description}
                    </Typography>

                    {/* Features */}
                    <Stack spacing={1.5}>
                      {service.features.map((feature, featureIndex) => (
                        <Stack key={feature} direction="row" alignItems="center" spacing={1.5}>
                          <Box
                            sx={{
                              width: 6,
                              height: 6,
                              borderRadius: '50%',
                              backgroundColor: service.color,
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'text.secondary',
                              fontWeight: 500,
                              fontSize: '0.875rem',
                            }}
                          >
                            {feature}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </m.div>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Box
      sx={{
        py: { xs: 20, md: 32 },
        backgroundColor: alpha(theme.palette.grey[50], 0.4),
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
            radial-gradient(circle at 20% 80%, ${alpha(
              theme.palette.primary.main,
              0.02
            )} 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, ${alpha(
              theme.palette.secondary.main,
              0.02
            )} 0%, transparent 50%)
          `,
          zIndex: 0,
        },
      }}
    >
      <Container component={MotionViewport} maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {renderDescription}

        {renderServices}
      </Container>
    </Box>
  );
}
 