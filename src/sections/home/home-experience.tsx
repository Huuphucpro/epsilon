'use client';

import { m } from 'framer-motion';
import { Container, Typography, Stack, Card, Grid, Box } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

const EXPERIENCE = [
  {
    position: 'Freelance Developer',
    company: 'Self-employed',
    period: 'Jan 2025 - Present',
    description: [
      'E-commerce web development with ReactJS, TypeScript, Tailwind CSS, Firebase',
      'Focus on UI implementation, API integration, responsive design',
    ],
  },
  {
    position: 'Software Engineer',
    company: 'TITAN Technology',
    period: 'Sep 2020 - Nov 2024',
    description: [
      'Domain: Audit',
      'Projects: Deloitte Levvia, Auvenir Commercial',
      'Responsibilities: ReactJS development, team support, client collaboration, Azure deployment',
      'Tech stack: ReactJS, .NET, SQL Server, Azure Services',
    ],
  },
  {
    position: 'Software Engineer',
    company: 'DXC Technology',
    period: 'Mar 2017 - Aug 2020',
    description: [
      'Domain: Insurance',
      'Projects: iPOS Base, AVIVA, MISR, PB360',
      'Responsibilities: UI/UX design, code conversion web-to-mobile, team mentoring',
      'Tech stack: AngularJS, Angular 8, Java, Jasper, SQL Server, MongoDB',
    ],
  },
];

const EDUCATION = [
  {
    school: 'FPT Aptech',
    degree: 'Higher Diploma in Software Engineering',
    period: '2014 - 2016',
  },
  {
    school: 'University of Finance & Marketing',
    degree: "Bachelor's Degree in Marketing",
    period: '2010 - 2014',
  },
];

export default function HomeExperience() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        bgcolor: 'background.default',
      }}
    >
      <Container>
        <Grid container spacing={8}>
          <Grid item xs={12} md={6}>
            <m.div variants={varFade().inUp}>
              <Typography
                variant="h2"
                sx={{
                  mb: 5,
                  fontWeight: 800,
                  background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Work Experience
              </Typography>

              <Stack spacing={4}>
                {EXPERIENCE.map((item, index) => (
                  <Card
                    key={index}
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
                      '&:hover': {
                        boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.12)}`,
                        transform: 'translateY(-4px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Stack spacing={3}>
                      <Stack direction="row" alignItems="flex-start" spacing={2}>
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: '12px',
                            bgcolor: alpha(theme.palette.primary.main, 0.08),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Iconify
                            icon="eva:briefcase-fill"
                            sx={{ color: 'primary.main', width: 24, height: 24 }}
                          />
                        </Box>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {item.position}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{ color: 'primary.main', fontWeight: 500 }}
                          >
                            {item.company}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            {item.period}
                          </Typography>
                        </Box>
                      </Stack>

                      <Stack spacing={1.5}>
                        {item.description.map((desc, i) => (
                          <Stack
                            key={i}
                            direction="row"
                            alignItems="flex-start"
                            spacing={2}
                            sx={{
                              p: 1.5,
                              borderRadius: 2,
                              bgcolor: alpha(theme.palette.grey[500], 0.04),
                            }}
                          >
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                bgcolor: 'primary.main',
                                mt: 0.5,
                              }}
                            />
                            <Typography variant="body2" sx={{ fontWeight: 400 }}>
                              {desc}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </Stack>
                  </Card>
                ))}
              </Stack>
            </m.div>
          </Grid>

          <Grid item xs={12} md={6}>
            <m.div variants={varFade().inUp}>
              <Typography
                variant="h2"
                sx={{
                  mb: 5,
                  fontWeight: 800,
                  background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.secondary.main} 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Education
              </Typography>

              <Stack spacing={4}>
                {EDUCATION.map((item, index) => (
                  <Card
                    key={index}
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      border: `1px solid ${alpha(theme.palette.secondary.main, 0.2)}`,
                      bgcolor: alpha(theme.palette.secondary.main, 0.02),
                      '&:hover': {
                        boxShadow: `0 12px 24px ${alpha(theme.palette.secondary.main, 0.12)}`,
                        transform: 'translateY(-4px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Stack spacing={3}>
                      <Stack direction="row" alignItems="flex-start" spacing={2}>
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: '12px',
                            bgcolor: alpha(theme.palette.secondary.main, 0.08),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Iconify
                            icon="eva:award-fill"
                            sx={{ color: 'secondary.main', width: 24, height: 24 }}
                          />
                        </Box>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {item.school}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{ color: 'secondary.main', fontWeight: 500 }}
                          >
                            {item.degree}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            {item.period}
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>
                  </Card>
                ))}
              </Stack>
            </m.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
