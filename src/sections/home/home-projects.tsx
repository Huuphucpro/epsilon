'use client';

import { m } from 'framer-motion';
import { Container, Typography, Stack, Card, Grid, Box, Chip, Button } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

const PROJECTS = [
  {
    title: 'Deloitte Levvia',
    category: 'Audit Platform',
    description:
      'A comprehensive audit management platform for multinational auditing processes. Built with ReactJS and .NET backend for enterprise-level audit workflows.',
    image: '/assets/images/projects/deloitte-levvia.jpg',
    technologies: ['ReactJS', '.NET', 'SQL Server', 'Azure Services'],
    features: [
      'Multi-tenant audit workflow management',
      'Real-time collaboration tools',
      'Advanced reporting and analytics',
      'Integration with external audit systems',
    ],
    role: 'Frontend Developer',
    duration: '2022 - 2024',
    status: 'Completed',
    company: 'TITAN Technology',
    links: {
      demo: '#',
      github: '#',
    },
  },
  {
    title: 'Auvenir Commercial',
    category: 'Business Platform',
    description:
      'Commercial audit platform designed for streamlined business auditing processes with modern UI/UX and enhanced user experience.',
    image: '/assets/images/projects/auvenir.jpg',
    technologies: ['ReactJS', 'TypeScript', 'Azure Services', 'REST APIs'],
    features: [
      'Interactive audit dashboards',
      'Document management system',
      'Client portal integration',
      'Automated workflow processes',
    ],
    role: 'Senior Frontend Developer',
    duration: '2021 - 2022',
    status: 'Completed',
    company: 'TITAN Technology',
    links: {
      demo: '#',
      github: '#',
    },
  },
  {
    title: 'MISR Insurance Platform',
    category: 'Insurance System',
    description:
      'Comprehensive insurance management system for agents to analyze customer data and provide suitable insurance packages for the Egyptian market.',
    image: '/assets/images/projects/misr.jpg',
    technologies: ['AngularJS', 'Angular 8', 'Java', 'MongoDB', 'Elasticsearch'],
    features: [
      'Customer data analytics and insights',
      'Insurance package recommendations',
      'Policy management system',
      'Claims processing workflow'
    ],
    role: 'Full-Stack Developer',
    duration: '2018 - 2020',
    status: 'Completed',
    company: 'DXC Technology',
    links: {
      demo: '#',
      github: '#',
    },
  },
  {
    title: 'E-commerce Platform',
    category: 'Freelance Project',
    description:
      'Modern e-commerce website built with latest technologies focusing on performance, user experience, and responsive design.',
    image: '/assets/images/projects/ecommerce.jpg',
    technologies: ['ReactJS', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    features: [
      'Responsive design for all devices',
      'Real-time inventory management',
      'Secure payment integration',
      'Advanced search and filtering',
    ],
    role: 'Full-Stack Developer',
    duration: '2024 - Present',
    status: 'In Progress',
    company: 'Freelance',
    links: {
      demo: '#',
      github: '#',
    },
  },
  {
    title: 'PB360 Analytics Platform',
    category: 'Insurance Analytics',
    description:
      'Advanced analytics platform for insurance brokers with comprehensive reporting, data visualization, and performance tracking.',
    image: '/assets/images/projects/pb360.jpg',
    technologies: ['Angular', 'Java', 'SQL Server', 'Jasper Reports'],
    features: [
      'Interactive data visualization',
      'Custom report generation',
      'Performance analytics dashboard',
      'Multi-broker support system',
    ],
    role: 'Frontend Developer',
    duration: '2019 - 2020',
    status: 'Completed',
    company: 'DXC Technology',
    links: {
      demo: '#',
      github: '#',
    },
  },
  {
    title: 'iPOS Base System',
    category: 'Point of Sale',
    description:
      'Modern point-of-sale system for retail businesses with comprehensive inventory management and sales analytics capabilities.',
    image: '/assets/images/projects/ipos.jpg',
    technologies: ['AngularJS', 'Java', 'MySQL', 'REST APIs'],
    features: [
      'Real-time sales tracking',
      'Inventory management system',
      'Customer relationship management',
      'Multi-location support',
    ],
    role: 'Frontend Developer',
    duration: '2017 - 2018',
    status: 'Completed',
    company: 'DXC Technology',
    links: {
      demo: '#',
      github: '#',
    },
  },
];

const getStatusColor = (status: string, theme: any) => {
  switch (status) {
    case 'Completed':
      return theme.palette.success.main;
    case 'In Progress':
      return theme.palette.warning.main;
    case 'Planning':
      return theme.palette.info.main;
    default:
      return theme.palette.grey[500];
  }
};

export default function HomeProjects() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        position: 'relative',
        bgcolor: 'background.default',
      }}
    >
      <Container>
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
              Featured Projects
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Typography
              variant="h5"
              sx={{ color: 'text.secondary', fontWeight: 400, lineHeight: 1.6 }}
            >
              A showcase of successful projects delivered across different domains including audit,
              insurance, and e-commerce platforms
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
                label="🏢 Enterprise Projects"
                sx={{
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
              <Chip
                label="💼 Client Solutions"
                sx={{
                  bgcolor: alpha(theme.palette.success.main, 0.08),
                  color: 'success.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
              <Chip
                label="🚀 Modern Tech Stack"
                sx={{
                  bgcolor: alpha(theme.palette.info.main, 0.08),
                  color: 'info.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            </Stack>
          </m.div>
        </Stack>

        <Grid container spacing={4}>
          {PROJECTS.map((project, index) => (
            <Grid key={project.title} item xs={12} md={6}>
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
                      '& .project-image': {
                        transform: 'scale(1.05)',
                      },
                      '& .project-overlay': {
                        opacity: 1,
                      },
                    },
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {/* Project Image */}
                  <Box
                    sx={{
                      position: 'relative',
                      height: 240,
                      overflow: 'hidden',
                      bgcolor: alpha(theme.palette.primary.main, 0.04),
                    }}
                  >
                    <Box
                      component="img"
                      className="project-image"
                      src={project.image}
                      alt={project.title}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'all 0.4s ease',
                      }}
                      onError={(e) => {
                        // Fallback if image doesn't exist
                        e.currentTarget.style.display = 'none';
                      }}
                    />

                    {/* Project Overlay */}
                    <Box
                      className="project-overlay"
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `linear-gradient(135deg, ${alpha(
                          theme.palette.primary.main,
                          0.8
                        )} 0%, ${alpha(theme.palette.secondary.main, 0.8)} 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Stack direction="row" spacing={2}>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<Iconify icon="eva:external-link-fill" />}
                          sx={{
                            bgcolor: 'white',
                            color: 'primary.main',
                            '&:hover': {
                              bgcolor: alpha('#ffffff', 0.9),
                            },
                          }}
                        >
                          View Demo
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Iconify icon="eva:github-fill" />}
                          sx={{
                            borderColor: 'white',
                            color: 'white',
                            '&:hover': {
                              bgcolor: alpha('#ffffff', 0.1),
                              borderColor: 'white',
                            },
                          }}
                        >
                          Code
                        </Button>
                      </Stack>
                    </Box>

                    {/* Status Badge */}
                    <Chip
                      label={project.status}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        bgcolor: alpha(getStatusColor(project.status, theme), 0.9),
                        color: 'white',
                        fontWeight: 600,
                        borderRadius: 2,
                      }}
                    />

                    {/* Category Badge */}
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        bgcolor: alpha(theme.palette.background.paper, 0.9),
                        color: 'text.primary',
                        fontWeight: 600,
                        borderRadius: 2,
                      }}
                    />
                  </Box>

                  {/* Project Content */}
                  <Box sx={{ p: 4 }}>
                    <Stack spacing={3}>
                      {/* Title and Description */}
                      <Stack spacing={2}>
                        <Typography variant="h5" sx={{ fontWeight: 700 }}>
                          {project.title}
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ color: 'text.secondary', lineHeight: 1.6 }}
                        >
                          {project.description}
                        </Typography>
                      </Stack>

                      {/* Technologies */}
                      <Stack spacing={1}>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 600, color: 'text.primary' }}
                        >
                          Technologies Used
                        </Typography>
                        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ gap: 1 }}>
                          {project.technologies.map((tech) => (
                            <Chip
                              key={tech}
                              label={tech}
                              size="small"
                              sx={{
                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                                color: 'primary.main',
                                fontWeight: 500,
                                borderRadius: 1.5,
                                fontSize: '0.75rem',
                              }}
                            />
                          ))}
                        </Stack>
                      </Stack>

                      {/* Key Features */}
                      <Stack spacing={1}>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 600, color: 'text.primary' }}
                        >
                          Key Features
                        </Typography>
                        <Stack spacing={0.5}>
                          {project.features.slice(0, 3).map((feature, i) => (
                            <Stack key={i} direction="row" alignItems="center" spacing={1}>
                              <Box
                                sx={{
                                  width: 6,
                                  height: 6,
                                  borderRadius: '50%',
                                  bgcolor: 'primary.main',
                                }}
                              />
                              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                {feature}
                              </Typography>
                            </Stack>
                          ))}
                        </Stack>
                      </Stack>

                      {/* Project Info */}
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack spacing={0.5}>
                          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            Role
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {project.role}
                          </Typography>
                        </Stack>
                        <Stack spacing={0.5} sx={{ textAlign: 'right' }}>
                          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            Duration
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {project.duration}
                          </Typography>
                        </Stack>
                      </Stack>

                      {/* Company Info */}
                      {project.company && (
                        <Stack spacing={0.5}>
                          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            Company
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                            {project.company}
                          </Typography>
                        </Stack>
                      )}
                    </Stack>
                  </Box>
                </Card>
              </m.div>
            </Grid>
          ))}
        </Grid>

        {/* View All Projects Button */}
        <m.div variants={varFade().inUp}>
          <Box sx={{ textAlign: 'center', mt: 8 }}>
            <Button
              variant="outlined"
              size="large"
              endIcon={<Iconify icon="eva:arrow-forward-fill" />}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                borderColor: alpha(theme.palette.primary.main, 0.5),
                color: 'primary.main',
                fontWeight: 600,
                '&:hover': {
                  borderColor: 'primary.main',
                  bgcolor: alpha(theme.palette.primary.main, 0.04),
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              View All Projects
            </Button>
          </Box>
        </m.div>
      </Container>
    </Box>
  );
}
