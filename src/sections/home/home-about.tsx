'use client';

import { m } from 'framer-motion';
import { Container, Typography, Stack, Card, Box, Grid } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

export default function HomeAbout() {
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
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <Stack spacing={4}>
              <m.div variants={varFade().inUp}>
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 800,
                    mb: 3,
                    background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  About Me
                </Typography>
              </m.div>

              <m.div variants={varFade().inUp}>
                <Typography
                  variant="h5"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.6,
                    fontWeight: 400,
                  }}
                >
                  Experienced software engineer specializing in front-end development with expertise
                  in React, Angular, and modern web technologies. Strong background in SCRUM
                  processes, team leadership, and mentoring abilities. Proven track record in
                  delivering enterprise-level solutions across audit and insurance domains.
                </Typography>
              </m.div>

              <m.div variants={varFade().inUp}>
                <Stack spacing={3}>
                  <Box
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      bgcolor: alpha(theme.palette.primary.main, 0.04),
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: 4,
                        height: '100%',
                        bgcolor: 'primary.main',
                        borderRadius: '0 2px 2px 0',
                      },
                    }}
                  >
                    <Stack spacing={2}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Iconify
                          icon="eva:quote-fill"
                          sx={{
                            color: 'primary.main',
                            width: 32,
                            height: 32,
                          }}
                        />
                        <Typography variant="h6" sx={{ color: 'primary.main' }}>
                          Testimonial
                        </Typography>
                      </Stack>

                      <Typography
                        variant="body1"
                        sx={{
                          fontStyle: 'italic',
                          fontSize: '1.1rem',
                          lineHeight: 1.6,
                          color: 'text.primary',
                        }}
                      >
                        &ldquo;Thuan is a good team member with the sense of humor. His technical
                        skills helps a lot in MISR development works. He always willing to help
                        other team member when they need. Thuan&apos;s English is an advantage for
                        him to be exposed more.&rdquo;
                      </Typography>

                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            bgcolor: alpha(theme.palette.primary.main, 0.12),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Typography variant="h6" sx={{ color: 'primary.main' }}>
                            HT
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            Mr. Hoa Ta
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            Project Manager
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>
                  </Box>
                </Stack>
              </m.div>
            </Stack>
          </Grid>

          <Grid item xs={12} md={6}>
            <m.div variants={varFade().inUp}>
              <Stack spacing={3}>
                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <Card
                      sx={{
                        p: 4,
                        textAlign: 'center',
                        height: '100%',
                        borderRadius: 3,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
                        '&:hover': {
                          boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.12)}`,
                          transform: 'translateY(-4px)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Stack spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 64,
                            height: 64,
                            borderRadius: '50%',
                            bgcolor: alpha(theme.palette.primary.main, 0.12),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 800 }}>
                            7+
                          </Typography>
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          Years of Experience
                        </Typography>
                      </Stack>
                    </Card>
                  </Grid>

                  <Grid item xs={6}>
                    <Card
                      sx={{
                        p: 4,
                        textAlign: 'center',
                        height: '100%',
                        borderRadius: 3,
                        border: `1px solid ${alpha(theme.palette.success.main, 0.08)}`,
                        '&:hover': {
                          boxShadow: `0 12px 24px ${alpha(theme.palette.success.main, 0.12)}`,
                          transform: 'translateY(-4px)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Stack spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 64,
                            height: 64,
                            borderRadius: '50%',
                            bgcolor: alpha(theme.palette.success.main, 0.12),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Typography variant="h4" sx={{ color: 'success.main', fontWeight: 800 }}>
                            20+
                          </Typography>
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          Projects Completed
                        </Typography>
                      </Stack>
                    </Card>
                  </Grid>

                  <Grid item xs={12}>
                    <Card
                      sx={{
                        p: 4,
                        textAlign: 'center',
                        borderRadius: 3,
                        border: `1px solid ${alpha(theme.palette.info.main, 0.08)}`,
                        '&:hover': {
                          boxShadow: `0 12px 24px ${alpha(theme.palette.info.main, 0.12)}`,
                          transform: 'translateY(-4px)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Stack spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 64,
                            height: 64,
                            borderRadius: '50%',
                            bgcolor: alpha(theme.palette.info.main, 0.12),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Typography variant="h4" sx={{ color: 'info.main', fontWeight: 800 }}>
                            815
                          </Typography>
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          TOEIC Score
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Professional English Proficiency
                        </Typography>
                      </Stack>
                    </Card>
                  </Grid>
                </Grid>
              </Stack>
            </m.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
