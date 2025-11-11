'use client';

import { m } from 'framer-motion';
import { Box, Container, Typography, Stack, Button, IconButton, Chip } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

export default function HomeHero() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 10, md: 15 },
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(135deg, 
          ${alpha(theme.palette.primary.main, 0.05)} 0%, 
          ${alpha(theme.palette.background.default, 1)} 25%,
          ${alpha(theme.palette.secondary.main, 0.03)} 50%,
          ${alpha(theme.palette.background.default, 1)} 75%,
          ${alpha(theme.palette.primary.main, 0.08)} 100%)`,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at 20% 20%, ${alpha(
            theme.palette.primary.main,
            0.1
          )} 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, ${alpha(
                        theme.palette.secondary.main,
                        0.08
                      )} 0%, transparent 50%)`,
          pointerEvents: 'none',
          zIndex: 0,
        },
      }}
    >
      <Container sx={{ position: 'relative', zIndex: 1 }}>
        <Stack
          spacing={5}
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={{ md: 'space-between' }}
          alignItems={{ md: 'center' }}
          sx={{ minHeight: '80vh' }}
        >
          <Stack spacing={4} sx={{ maxWidth: 580 }}>
            <m.div variants={varFade().inUp}>
              <Chip
                label="👋 Available for work"
                sx={{
                  bgcolor: alpha(theme.palette.success.main, 0.12),
                  color: 'success.main',
                  fontWeight: 600,
                  mb: 2,
                  borderRadius: 2,
                  '&:hover': {
                    bgcolor: alpha(theme.palette.success.main, 0.16),
                  },
                }}
              />
            </m.div>

            <m.div variants={varFade().inUp}>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  lineHeight: 1.2,
                  mb: 2,
                  background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Hi, I&apos;m Duong Minh Thuan
              </Typography>
            </m.div>

            <m.div variants={varFade().inUp}>
              <Typography
                variant="h4"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Software Engineer
              </Typography>
            </m.div>

            <m.div variants={varFade().inUp}>
              <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.6,
                  maxWidth: 480,
                  fontWeight: 400,
                }}
              >
                7+ years of experience in web development with React & Angular. Passionate about
                creating elegant solutions and mentoring teams.
              </Typography>
            </m.div>

            <m.div variants={varFade().inUp}>
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" spacing={2}>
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
                    <Iconify icon="eva:email-fill" sx={{ color: 'primary.main' }} />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                      Email
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      duongthuan204@gmail.com
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      bgcolor: alpha(theme.palette.success.main, 0.08),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Iconify icon="eva:phone-fill" sx={{ color: 'success.main' }} />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                      Phone
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      0357 232 898
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      bgcolor: alpha(theme.palette.info.main, 0.08),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Iconify icon="eva:pin-fill" sx={{ color: 'info.main' }} />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                      Location
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      Ho Chi Minh City, Vietnam
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </m.div>

            <m.div variants={varFade().inUp}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  href="mailto:duongthuan204@gmail.com"
                  startIcon={<Iconify icon="eva:email-fill" />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 2,
                    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.24)}`,
                    '&:hover': {
                      boxShadow: `0 12px 32px ${alpha(theme.palette.primary.main, 0.32)}`,
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Contact Me
                </Button>

                <Stack direction="row" spacing={1}>
                  <IconButton
                    component="a"
                    href="https://github.com/duongthuan204"
                    target="_blank"
                    rel="noopener"
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.grey[500], 0.08),
                      '&:hover': {
                        bgcolor: alpha(theme.palette.grey[500], 0.16),
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Iconify icon="eva:github-fill" />
                  </IconButton>

                  <IconButton
                    component="a"
                    href="https://linkedin.com/in/duongthuan204"
                    target="_blank"
                    rel="noopener"
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.grey[500], 0.08),
                      '&:hover': {
                        bgcolor: alpha(theme.palette.grey[500], 0.16),
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Iconify icon="eva:linkedin-fill" />
                  </IconButton>
                </Stack>
              </Stack>
            </m.div>
          </Stack>

          <m.div variants={varFade().inUp}>
            <Box
              sx={{
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -20,
                  left: -20,
                  right: -20,
                  bottom: -20,
                  background: `linear-gradient(135deg, ${alpha(
                    theme.palette.primary.main,
                    0.2
                  )} 0%, ${alpha(theme.palette.secondary.main, 0.2)} 100%)`,
                  borderRadius: '24px',
                  zIndex: -1,
                  filter: 'blur(20px)',
                },
              }}
            >
              <Box
                component="img"
                src="/assets/images/avatar/profile.jpg"
                alt="Duong Minh Thuan"
                sx={{
                  width: { xs: '100%', md: '420px' },
                  height: { xs: 'auto', md: '420px' },
                  objectFit: 'cover',
                  borderRadius: '20px',
                  boxShadow: `0 24px 48px ${alpha(theme.palette.grey[900], 0.12)}`,
                  border: `4px solid ${alpha(theme.palette.background.paper, 0.8)}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    boxShadow: `0 32px 64px ${alpha(theme.palette.grey[900], 0.16)}`,
                  },
                }}
              />
            </Box>
          </m.div>
        </Stack>
      </Container>
    </Box>
  );
}
