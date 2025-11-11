'use client';

import { m } from 'framer-motion';
import { Container, Typography, Stack, Card, Grid, Box, Chip } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

const SERVICES = [
  {
    icon: 'eva:code-fill',
    title: 'Frontend Development',
    description:
      'Building modern, responsive web applications using React, Angular, and latest frontend technologies.',
    features: [
      'React.js & Next.js Development',
      'Angular & TypeScript',
      'Responsive Design',
      'Performance Optimization',
      'Modern UI/UX Implementation',
    ],
    color: '#61DAFB',
    bgGradient: 'linear-gradient(135deg, #61DAFB 0%, #21D4FD 100%)',
  },
  {
    icon: 'eva:server-fill',
    title: 'Backend Development',
    description:
      'Developing robust server-side applications with .NET, Java, and modern backend architectures.',
    features: [
      '.NET Core & Framework',
      'Java Spring Boot',
      'RESTful API Design',
      'Database Integration',
      'Microservices Architecture',
    ],
    color: '#512BD4',
    bgGradient: 'linear-gradient(135deg, #512BD4 0%, #7C3AED 100%)',
  },
  {
    icon: 'eva:database-fill',
    title: 'Database Solutions',
    description:
      'Designing and optimizing database systems for scalable and efficient data management.',
    features: [
      'SQL Server & MySQL',
      'MongoDB & NoSQL',
      'Database Design',
      'Query Optimization',
      'Data Migration',
    ],
    color: '#FF6B35',
    bgGradient: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)',
  },
  {
    icon: 'eva:cloud-upload-fill',
    title: 'Cloud Integration',
    description:
      'Implementing cloud-based solutions using Azure, AWS, and modern DevOps practices.',
    features: [
      'Azure Cloud Services',
      'AWS Solutions',
      'CI/CD Pipelines',
      'Docker & Kubernetes',
      'Cloud Architecture',
    ],
    color: '#0078D4',
    bgGradient: 'linear-gradient(135deg, #0078D4 0%, #00BCF2 100%)',
  },
  {
    icon: 'eva:smartphone-fill',
    title: 'Mobile Development',
    description:
      'Creating cross-platform mobile applications with React Native and modern mobile technologies.',
    features: [
      'React Native Development',
      'Cross-platform Solutions',
      'Mobile UI/UX Design',
      'App Store Deployment',
      'Performance Optimization',
    ],
    color: '#10B981',
    bgGradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  },
  {
    icon: 'eva:shield-checkmark-fill',
    title: 'Quality Assurance',
    description:
      'Ensuring high-quality software through comprehensive testing and quality assurance processes.',
    features: [
      'Automated Testing',
      'Selenium WebDriver',
      'Unit & Integration Testing',
      'Performance Testing',
      'Code Quality Review',
    ],
    color: '#EF4444',
    bgGradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
  },
];

export default function HomeServices() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        position: 'relative',
        bgcolor: 'background.neutral',
        overflow: 'hidden',
      }}
    >
      {/* Background Decorations */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at 20% 20%, ${alpha(
            theme.palette.primary.main,
            0.05
          )} 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, ${alpha(
                        theme.palette.secondary.main,
                        0.05
                      )} 0%, transparent 50%)`,
        }}
      />

      <Container sx={{ position: 'relative' }}>
        <Stack spacing={3} sx={{ maxWidth: 720, mx: 'auto', textAlign: 'center', mb: 10 }}>
          <m.div variants={varFade().inUp}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              Professional Services
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Typography
              variant="h5"
              sx={{ color: 'text.secondary', fontWeight: 400, lineHeight: 1.6 }}
            >
              Comprehensive software development services tailored to meet your business needs with
              cutting-edge technologies
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              flexWrap="wrap"
              sx={{ gap: 1 }}
            >
              <Chip
                label="🚀 7+ Years Experience"
                sx={{
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
              <Chip
                label="💼 Enterprise Solutions"
                sx={{
                  bgcolor: alpha(theme.palette.success.main, 0.08),
                  color: 'success.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
              <Chip
                label="🌟 Quality Guaranteed"
                sx={{
                  bgcolor: alpha(theme.palette.warning.main, 0.08),
                  color: 'warning.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            </Stack>
          </m.div>
        </Stack>

        <Grid container spacing={4}>
          {SERVICES.map((service, index) => (
            <Grid key={service.title} item xs={12} md={6} lg={4}>
              <m.div variants={varFade().inUp} transition={{ delay: index * 0.1 }}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: 4,
                    overflow: 'hidden',
                    border: `1px solid ${alpha(theme.palette.grey[300], 0.1)}`,
                    background: `linear-gradient(145deg, 
                      ${alpha(theme.palette.background.paper, 0.8)} 0%, 
                      ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
                    backdropFilter: 'blur(20px)',
                    position: 'relative',
                    '&:hover': {
                      transform: 'translateY(-12px)',
                      boxShadow: `0 24px 48px ${alpha(service.color, 0.2)}`,
                      '& .service-icon': {
                        transform: 'scale(1.1) rotate(5deg)',
                        color: service.color,
                      },
                      '& .service-gradient': {
                        opacity: 0.1,
                      },
                    },
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {/* Background Gradient */}
                  <Box
                    className="service-gradient"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: service.bgGradient,
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                    }}
                  />

                  <Box sx={{ p: 4, position: 'relative' }}>
                    <Stack spacing={3}>
                      {/* Icon */}
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 80,
                          height: 80,
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, ${alpha(
                            service.color,
                            0.1
                          )} 0%, ${alpha(service.color, 0.2)} 100%)`,
                          border: `2px solid ${alpha(service.color, 0.2)}`,
                          mb: 1,
                        }}
                      >
                        <Iconify
                          icon={service.icon}
                          className="service-icon"
                          sx={{
                            width: 40,
                            height: 40,
                            color: service.color,
                            transition: 'all 0.3s ease',
                          }}
                        />
                      </Box>

                      {/* Title and Description */}
                      <Stack spacing={2}>
                        <Typography variant="h5" sx={{ fontWeight: 700 }}>
                          {service.title}
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ color: 'text.secondary', lineHeight: 1.6 }}
                        >
                          {service.description}
                        </Typography>
                      </Stack>

                      {/* Features */}
                      <Stack spacing={1}>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 600, color: 'text.primary' }}
                        >
                          Key Capabilities
                        </Typography>
                        <Stack spacing={1}>
                          {service.features.map((feature, i) => (
                            <Stack key={i} direction="row" alignItems="center" spacing={1.5}>
                              <Box
                                sx={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  bgcolor: service.color,
                                  flexShrink: 0,
                                }}
                              />
                              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                {feature}
                              </Typography>
                            </Stack>
                          ))}
                        </Stack>
                      </Stack>

                      {/* Service Badge */}
                      <Box sx={{ mt: 2 }}>
                        <Chip
                          label="Available"
                          size="small"
                          sx={{
                            bgcolor: alpha(service.color, 0.1),
                            color: service.color,
                            fontWeight: 600,
                            borderRadius: 2,
                            border: `1px solid ${alpha(service.color, 0.2)}`,
                          }}
                        />
                      </Box>
                    </Stack>
                  </Box>
                </Card>
              </m.div>
            </Grid>
          ))}
        </Grid>

        {/* Call to Action */}
        <m.div variants={varFade().inUp}>
          <Box sx={{ textAlign: 'center', mt: 10 }}>
            <Card
              sx={{
                p: 6,
                borderRadius: 4,
                background: `linear-gradient(135deg, 
                  ${alpha(theme.palette.primary.main, 0.08)} 0%, 
                  ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                backdropFilter: 'blur(20px)',
              }}
            >
              <Stack spacing={3} alignItems="center">
                <Typography variant="h4" sx={{ fontWeight: 700, textAlign: 'center' }}>
                  Ready to Start Your Project?
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: 'text.secondary', textAlign: 'center', maxWidth: 600 }}
                >
                  Let&apos;s discuss how we can bring your ideas to life with modern technology
                  solutions
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 3,
                      py: 1.5,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                      color: 'primary.main',
                    }}
                  >
                    <Iconify icon="eva:email-fill" width={20} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      duongthuan204@gmail.com
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 3,
                      py: 1.5,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.success.main, 0.08),
                      color: 'success.main',
                    }}
                  >
                    <Iconify icon="eva:phone-fill" width={20} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      0357 232 898
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </Card>
          </Box>
        </m.div>
      </Container>
    </Box>
  );
}
