'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

const SERVICES_OPTIONS = [
  'Web Development',
  'Mobile App Development',
  'Cloud Solutions',
  'AI & Machine Learning',
  'DevOps & CI/CD',
  'Technical Consulting',
  'Digital Transformation',
  'Custom Software Development',
];

const CONTACT_INFO = [
  {
    title: 'Email',
    value: 'hello@epsilon.tech',
    icon: 'eva:email-outline',
    color: '#1976d2',
  },
  {
    title: 'Phone',
    value: '+84 (0) 123 456 789',
    icon: 'eva:phone-outline',
    color: '#388e3c',
  },
  {
    title: 'Office',
    value: 'Ho Chi Minh City, Vietnam',
    icon: 'eva:pin-outline',
    color: '#f57c00',
  },
  {
    title: 'Response Time',
    value: '< 24 hours',
    icon: 'eva:clock-outline',
    color: '#7b1fa2',
  },
];

// ----------------------------------------------------------------------

export default function EpsilonContact() {
  const theme = useTheme();

  const renderDescription = (
    <Stack spacing={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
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
          BẮT ĐẦU DỰ ÁN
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
          Ready to Transform
          <br />
          <Box component="span" sx={{ color: 'primary.main' }}>
            Your Ideas?
          </Box>
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography
          variant="h5"
          sx={{
            color: 'text.secondary',
            fontWeight: 400,
            lineHeight: 1.7,
            maxWidth: 480,
            mx: { xs: 'auto', md: 'unset' },
          }}
        >
          Hãy kể cho chúng tôi về dự án của bạn. Epsilon sẽ biến ý tưởng thành hiện thực với công
          nghệ tiên tiến và quy trình chuyên nghiệp.
        </Typography>
      </m.div>

      {/* Contact Info */}
      <m.div variants={varFade().inUp}>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {CONTACT_INFO.map((info, index) => (
            <Grid key={info.title} xs={12} sm={6}>
              <m.div variants={varFade().inUp} transition={{ delay: 0.1 + index * 0.1 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 1.5,
                      backgroundColor: alpha(info.color, 0.08),
                      border: `1px solid ${alpha(info.color, 0.2)}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Iconify icon={info.icon} width={24} sx={{ color: info.color }} />
                  </Box>

                  <Stack spacing={0.5}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.875rem',
                      }}
                    >
                      {info.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      {info.value}
                    </Typography>
                  </Stack>
                </Stack>
              </m.div>
            </Grid>
          ))}
        </Grid>
      </m.div>
    </Stack>
  );

  const renderForm = (
    <m.div variants={varFade().inRight}>
      <Box
        sx={{
          p: 5,
          borderRadius: 3,
          backgroundColor: 'background.paper',
          border: `1px solid ${alpha(theme.palette.grey[300], 0.3)}`,
          boxShadow: `0 20px 60px ${alpha(theme.palette.grey[900], 0.08)}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '40%',
            height: '100%',
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.02
            )} 0%, transparent 50%)`,
            zIndex: 0,
          }}
        />

        <Stack spacing={4} sx={{ position: 'relative', zIndex: 1 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              textAlign: 'center',
            }}
          >
            Gửi Yêu Cầu Tư Vấn
          </Typography>

          <Stack spacing={3}>
            <Grid container spacing={2}>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Họ và Tên *"
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&:hover fieldset': {
                        borderColor: 'primary.main',
                      },
                    },
                  }}
                />
              </Grid>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email *"
                  variant="outlined"
                  type="email"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&:hover fieldset': {
                        borderColor: 'primary.main',
                      },
                    },
                  }}
                />
              </Grid>
            </Grid>

            <Grid container spacing={2}>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Số Điện Thoại"
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&:hover fieldset': {
                        borderColor: 'primary.main',
                      },
                    },
                  }}
                />
              </Grid>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Dịch Vụ Quan Tâm *"
                  variant="outlined"
                  defaultValue=""
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&:hover fieldset': {
                        borderColor: 'primary.main',
                      },
                    },
                  }}
                >
                  {SERVICES_OPTIONS.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Chi Tiết Dự Án *"
              variant="outlined"
              multiline
              rows={4}
              placeholder="Mô tả chi tiết về dự án, yêu cầu kỹ thuật, timeline mong muốn..."
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: 'primary.main',
                  },
                },
              }}
            />

            <Button
              variant="contained"
              size="large"
              fullWidth
              endIcon={<Iconify icon="eva:arrow-forward-fill" />}
              sx={{
                py: 1.5,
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
              Gửi Yêu Cầu Tư Vấn
            </Button>

            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                textAlign: 'center',
                fontSize: '0.875rem',
              }}
            >
              * Epsilon cam kết bảo mật thông tin và phản hồi trong vòng 24h
            </Typography>
          </Stack>
        </Stack>
      </Box>
    </m.div>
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
          bottom: 0,
          left: 0,
          width: '100%',
          height: '60%',
          background: `linear-gradient(180deg, transparent 0%, ${alpha(
            theme.palette.primary.main,
            0.02
          )} 100%)`,
          zIndex: 0,
        },
      }}
    >
      <Container component={MotionViewport} maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 8, md: 12 }} alignItems="center">
          <Grid xs={12} md={5}>
            {renderDescription}
          </Grid>

          <Grid xs={12} md={7}>
            {renderForm}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
 