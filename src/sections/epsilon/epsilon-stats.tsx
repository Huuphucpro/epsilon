'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

const STATS = [
  {
    title: 'Dự Án Hoàn Thành',
    value: '100+',
    description: 'Đa dạng lĩnh vực từ e-commerce đến enterprise solutions',
    icon: 'eva:checkmark-circle-2-outline',
    color: '#1976d2',
  },
  {
    title: 'Năm Kinh Nghiệm',
    value: '5+',
    description: 'Phát triển và hoàn thiện quy trình phát triển chuyên nghiệp',
    icon: 'eva:award-outline',
    color: '#388e3c',
  },
  {
    title: 'Khách Hàng Hài Lòng',
    value: '98%',
    description: 'Dựa trên feedback và đánh giá từ các dự án đã hoàn thành',
    icon: 'eva:heart-outline',
    color: '#f57c00',
  },
  {
    title: 'Hỗ Trợ Kỹ Thuật',
    value: '24/7',
    description: 'Đội ngũ technical support luôn sẵn sàng hỗ trợ khách hàng',
    icon: 'eva:headphones-outline',
    color: '#7b1fa2',
  },
  {
    title: 'Team Size',
    value: '20+',
    description: 'Đội ngũ developers, designers và technical consultants',
    icon: 'eva:people-outline',
    color: '#d32f2f',
  },
  {
    title: 'Công Nghệ Mới',
    value: '50+',
    description: 'Technologies và frameworks được sử dụng trong các dự án',
    icon: 'eva:code-outline',
    color: '#1976d2',
  },
];

// ----------------------------------------------------------------------

export default function EpsilonStats() {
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
          THÀNH TÍCH & SỐ LIỆU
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
          Những Con Số
          <br />
          <Box component="span" sx={{ color: 'primary.main' }}>
            Ấn Tượng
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
          Hành trình 5 năm phát triển của Epsilon được chứng minh qua những con số và thành tích cụ
          thể trong ngành công nghệ.
        </Typography>
      </m.div>
    </Stack>
  );

  const renderStats = (
    <Grid container spacing={{ xs: 4, md: 6 }}>
      {STATS.map((stat, index) => (
        <Grid key={stat.title} xs={12} sm={6} md={4}>
          <m.div variants={varFade().inUp} transition={{ delay: 0.1 + index * 0.1 }}>
            <Box
              sx={{
                p: { xs: 5, md: 6 },
                borderRadius: 3,
                textAlign: 'center',
                background: `linear-gradient(135deg, ${alpha(stat.color, 0.05)} 0%, ${alpha(
                  stat.color,
                  0.02
                )} 100%)`,
                border: `1px solid ${alpha(stat.color, 0.1)}`,
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: `0 20px 64px ${alpha(stat.color, 0.15)}`,
                  '& .stat-icon': {
                    transform: 'scale(1.1) rotate(5deg)',
                  },
                  '& .stat-bg': {
                    opacity: 0.1,
                  },
                },
              }}
            >
              {/* Background Pattern */}
              <Box
                className="stat-bg"
                sx={{
                  position: 'absolute',
                  top: -20,
                  right: -20,
                  width: 100,
                  height: 100,
                  opacity: 0.03,
                  transition: 'opacity 0.4s ease',
                  background: `radial-gradient(circle, ${stat.color} 0%, transparent 70%)`,
                }}
              />

              <Stack spacing={3} alignItems="center">
                {/* Icon */}
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: 2.5,
                    backgroundColor: alpha(stat.color, 0.1),
                    border: `2px solid ${alpha(stat.color, 0.2)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Iconify
                    icon={stat.icon}
                    width={40}
                    className="stat-icon"
                    sx={{
                      color: stat.color,
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  />
                </Box>

                {/* Value */}
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: '2.5rem', md: '3rem' },
                    lineHeight: 1,
                    color: stat.color,
                    fontFamily: 'monospace',
                  }}
                >
                  {stat.value}
                </Typography>

                {/* Title */}
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: 'text.primary',
                    lineHeight: 1.2,
                  }}
                >
                  {stat.title}
                </Typography>

                {/* Description */}
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.6,
                    fontSize: '0.95rem',
                  }}
                >
                  {stat.description}
                </Typography>
              </Stack>
            </Box>
          </m.div>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Box
      sx={{
        py: { xs: 20, md: 32 },
        backgroundColor: alpha(theme.palette.grey[50], 0.3),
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
            radial-gradient(ellipse at 25% 25%, ${alpha(
              theme.palette.primary.main,
              0.02
            )} 0%, transparent 50%),
            radial-gradient(ellipse at 75% 75%, ${alpha(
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

        {renderStats}
      </Container>
    </Box>
  );
}
 