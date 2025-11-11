'use client';

import { m } from 'framer-motion';
import { Container, Typography, Stack, Card, Grid, Box, TextField, Button } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

export default function HomeContact() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        position: 'relative',
        bgcolor: alpha(theme.palette.grey[50], 0.5),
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
                Get in Touch
              </Typography>

              <Card
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
                  boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
                }}
              >
                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    label="Name"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Email"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Subject"
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Message"
                    multiline
                    rows={4}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      },
                    }}
                  />

                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<Iconify icon="eva:email-fill" />}
                    sx={{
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
                    Send Message
                  </Button>
                </Stack>
              </Card>
            </m.div>
          </Grid>

          <Grid item xs={12} md={6}>
            <m.div variants={varFade().inUp}>
              <Typography variant="h3" sx={{ mb: 5 }}>
                Contact Info
              </Typography>

              <Card sx={{ p: 3 }}>
                <Stack spacing={3}>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Iconify
                      icon="eva:pin-fill"
                      sx={{ color: 'primary.main', width: 24, height: 24 }}
                    />
                    <Box>
                      <Typography variant="subtitle2">Location</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Thoi An Ward, Ho Chi Minh City, Vietnam
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Iconify
                      icon="eva:email-fill"
                      sx={{ color: 'primary.main', width: 24, height: 24 }}
                    />
                    <Box>
                      <Typography variant="subtitle2">Email</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        duongthuan204@gmail.com
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Iconify
                      icon="eva:phone-fill"
                      sx={{ color: 'primary.main', width: 24, height: 24 }}
                    />
                    <Box>
                      <Typography variant="subtitle2">Phone</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        0357 232 898
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2}>
                    <Button
                      fullWidth
                      variant="outlined"
                      href="https://github.com/duongthuan204"
                      target="_blank"
                      startIcon={<Iconify icon="eva:github-fill" />}
                    >
                      GitHub
                    </Button>

                    <Button
                      fullWidth
                      variant="outlined"
                      href="https://linkedin.com/in/duongthuan204"
                      target="_blank"
                      startIcon={<Iconify icon="eva:linkedin-fill" />}
                    >
                      LinkedIn
                    </Button>
                  </Stack>
                </Stack>
              </Card>
            </m.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
