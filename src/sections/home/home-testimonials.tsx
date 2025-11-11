'use client';

import { m } from 'framer-motion';
import { Container, Typography, Stack, Card, Grid, Box, Avatar, Rating } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

const TESTIMONIALS = [
  {
    name: 'Hoa Ta',
    role: 'Project Manager',
    company: 'TITAN Technology',
    avatar: '/assets/images/avatar/avatar_1.jpg',
    rating: 5,
    content:
      'Thuan is an exceptional developer with strong technical skills and excellent problem-solving abilities. His dedication to delivering high-quality solutions and his collaborative approach make him a valuable team member. I highly recommend him for any software development project.',
    project: 'Deloitte Levvia Platform',
    duration: '2022-2024',
  },
  {
    name: 'Sarah Johnson',
    role: 'Technical Lead',
    company: 'DXC Technology',
    avatar: '/assets/images/avatar/avatar_2.jpg',
    rating: 5,
    content:
      'Working with Thuan on the MISR Insurance Platform was a great experience. His expertise in Angular and Java, combined with his attention to detail, resulted in a robust and scalable solution. He consistently delivered quality work on time.',
    project: 'MISR Insurance Platform',
    duration: '2018-2020',
  },
  {
    name: 'Michael Chen',
    role: 'Senior Developer',
    company: 'Freelance Client',
    avatar: '/assets/images/avatar/avatar_3.jpg',
    rating: 5,
    content:
      'Thuan developed our e-commerce platform with exceptional skill and professionalism. The website is fast, responsive, and user-friendly. His communication throughout the project was excellent, and he delivered beyond our expectations.',
    project: 'E-commerce Platform',
    duration: '2024',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Product Owner',
    company: 'Insurance Solutions Inc.',
    avatar: '/assets/images/avatar/avatar_4.jpg',
    rating: 5,
    content:
      'The PB360 analytics platform that Thuan helped develop has significantly improved our business operations. His understanding of both frontend and backend technologies, along with his ability to translate business requirements into technical solutions, is impressive.',
    project: 'PB360 Analytics Platform',
    duration: '2019-2020',
  },
  {
    name: 'David Kim',
    role: 'CTO',
    company: 'Retail Solutions Ltd.',
    avatar: '/assets/images/avatar/avatar_5.jpg',
    rating: 5,
    content:
      "Thuan's work on our iPOS system was outstanding. He delivered a modern, efficient point-of-sale solution that has streamlined our retail operations. His technical expertise and professional approach made the entire development process smooth.",
    project: 'iPOS Base System',
    duration: '2017-2018',
  },
  {
    name: 'Lisa Thompson',
    role: 'Business Analyst',
    company: 'Audit Solutions Group',
    avatar: '/assets/images/avatar/avatar_6.jpg',
    rating: 5,
    content:
      'The Auvenir Commercial platform developed by Thuan has transformed our audit processes. His ability to create intuitive user interfaces while maintaining complex backend functionality is remarkable. Highly recommended for enterprise-level projects.',
    project: 'Auvenir Commercial',
    duration: '2021-2022',
  },
];

export default function HomeTestimonials() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        position: 'relative',
        bgcolor: 'background.default',
        overflow: 'hidden',
      }}
    >
      {/* Background Decorations */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(
            theme.palette.primary.main,
            0.03
          )} 0%, transparent 70%)`,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          right: '-10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(
            theme.palette.secondary.main,
            0.03
          )} 0%, transparent 70%)`,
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
              Client Testimonials
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Typography
              variant="h5"
              sx={{ color: 'text.secondary', fontWeight: 400, lineHeight: 1.6 }}
            >
              What clients and colleagues say about working with me on various projects
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Stack direction="row" spacing={2} justifyContent="center" alignItems="center">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Rating value={5} readOnly size="small" />
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  5.0
                </Typography>
              </Box>
              <Box sx={{ width: 1, height: 20, bgcolor: 'divider' }} />
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                Based on {TESTIMONIALS.length} reviews
              </Typography>
            </Stack>
          </m.div>
        </Stack>

        <Grid container spacing={4}>
          {TESTIMONIALS.map((testimonial, index) => (
            <Grid key={testimonial.name} item xs={12} md={6} lg={4}>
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
                      transform: 'translateY(-8px)',
                      boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                    },
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  <Box sx={{ p: 4 }}>
                    <Stack spacing={3}>
                      {/* Quote Icon */}
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <Iconify
                          icon="eva:quote-left-fill"
                          sx={{
                            width: 40,
                            height: 40,
                            color: alpha(theme.palette.primary.main, 0.5),
                          }}
                        />
                        <Rating value={testimonial.rating} readOnly size="small" />
                      </Box>

                      {/* Testimonial Content */}
                      <Typography
                        variant="body1"
                        sx={{
                          color: 'text.secondary',
                          lineHeight: 1.6,
                          fontStyle: 'italic',
                          minHeight: 120,
                        }}
                      >
                        &ldquo;{testimonial.content}&rdquo;
                      </Typography>

                      {/* Project Info */}
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          bgcolor: alpha(theme.palette.primary.main, 0.04),
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                        }}
                      >
                        <Stack spacing={1}>
                          <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 600, color: 'primary.main' }}
                          >
                            {testimonial.project}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            Project Duration: {testimonial.duration}
                          </Typography>
                        </Stack>
                      </Box>

                      {/* Client Info */}
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          sx={{
                            width: 56,
                            height: 56,
                            border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                          }}
                          onError={(e) => {
                            // Fallback if image doesn't exist
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <Stack spacing={0.5}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {testimonial.name}
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {testimonial.role}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: 'primary.main', fontWeight: 600 }}
                          >
                            {testimonial.company}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Stack>
                  </Box>
                </Card>
              </m.div>
            </Grid>
          ))}
        </Grid>

        {/* Trust Indicators */}
        <m.div variants={varFade().inUp}>
          <Box sx={{ textAlign: 'center', mt: 10 }}>
            <Card
              sx={{
                p: 6,
                borderRadius: 4,
                background: `linear-gradient(135deg, 
                  ${alpha(theme.palette.success.main, 0.08)} 0%, 
                  ${alpha(theme.palette.primary.main, 0.08)} 100%)`,
                border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                backdropFilter: 'blur(20px)',
              }}
            >
              <Stack spacing={4}>
                <Typography variant="h4" sx={{ fontWeight: 700, textAlign: 'center' }}>
                  Why Choose Me?
                </Typography>

                <Grid container spacing={4}>
                  <Grid item xs={12} sm={6} md={3}>
                    <Stack spacing={1} alignItems="center">
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: alpha(theme.palette.success.main, 0.1),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Iconify icon="eva:award-fill" width={28} sx={{ color: 'success.main' }} />
                      </Box>
                      <Typography variant="h4" sx={{ fontWeight: 800, color: 'success.main' }}>
                        7+
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', textAlign: 'center' }}
                      >
                        Years of Experience
                      </Typography>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} sm={6} md={3}>
                    <Stack spacing={1} alignItems="center">
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Iconify
                          icon="eva:briefcase-fill"
                          width={28}
                          sx={{ color: 'primary.main' }}
                        />
                      </Box>
                      <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                        20+
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', textAlign: 'center' }}
                      >
                        Projects Completed
                      </Typography>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} sm={6} md={3}>
                    <Stack spacing={1} alignItems="center">
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: alpha(theme.palette.warning.main, 0.1),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Iconify icon="eva:star-fill" width={28} sx={{ color: 'warning.main' }} />
                      </Box>
                      <Typography variant="h4" sx={{ fontWeight: 800, color: 'warning.main' }}>
                        5.0
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', textAlign: 'center' }}
                      >
                        Client Rating
                      </Typography>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} sm={6} md={3}>
                    <Stack spacing={1} alignItems="center">
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          bgcolor: alpha(theme.palette.info.main, 0.1),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Iconify icon="eva:people-fill" width={28} sx={{ color: 'info.main' }} />
                      </Box>
                      <Typography variant="h4" sx={{ fontWeight: 800, color: 'info.main' }}>
                        15+
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', textAlign: 'center' }}
                      >
                        Happy Clients
                      </Typography>
                    </Stack>
                  </Grid>
                </Grid>
              </Stack>
            </Card>
          </Box>
        </m.div>
      </Container>
    </Box>
  );
}
