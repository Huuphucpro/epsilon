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

const FEATURES = [
  {
    title: 'Đội Ngũ Chuyên Nghiệp',
    description:
      'Team developers giàu kinh nghiệm với chuyên môn sâu về các công nghệ mới nhất và best practices.',
    icon: 'eva:people-outline',
  },
  {
    title: 'Chất Lượng Đảm Bảo',
    description:
      'Quy trình phát triển nghiêm ngặt với testing, code review và quality assurance toàn diện.',
    icon: 'eva:shield-check-outline',
  },
  {
    title: 'Giao Hàng Đúng Hẹn',
    description:
      'Cam kết timeline và milestone rõ ràng, theo dõi tiến độ real-time và báo cáo định kỳ.',
    icon: 'eva:clock-outline',
  },
  {
    title: 'Hỗ Trợ 24/7',
    description: 'Technical support và maintenance liên tục để đảm bảo hệ thống hoạt động ổn định.',
    icon: 'eva:headphones-outline',
  },
  {
    title: 'Công Nghệ Tiên Tiến',
    description:
      'Luôn cập nhật và áp dụng những technology stack và framework mới nhất trong ngành.',
    icon: 'eva:trending-up-outline',
  },
  {
    title: 'Giá Cả Cạnh Tranh',
    description:
      'Optimize cost-performance ratio với giải pháp phù hợp budget và yêu cầu của từng dự án.',
    icon: 'eva:award-outline',
  },
];

const EXPERTISE = [
  {
    title: 'Frontend Development',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    percentage: 95,
    color: '#1976d2',
  },
  {
    title: 'Backend Development',
    skills: ['Node.js', 'Python', 'Java', 'PostgreSQL'],
    percentage: 92,
    color: '#388e3c',
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    percentage: 88,
    color: '#f57c00',
  },
  {
    title: 'Mobile Development',
    skills: ['React Native', 'Flutter', 'iOS', 'Android'],
    percentage: 90,
    color: '#7b1fa2',
  },
];

// ----------------------------------------------------------------------

export default function EpsilonAbout() {
  const theme = useTheme();

  const renderDescription = (
    <Stack spacing={4} sx={{ mb: { xs: 8, md: 0 } }}>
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
          TẠI SAO CHỌN EPSILON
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
          Đối Tác Tin Cậy
          <br />
          <Box component="span" sx={{ color: 'primary.main' }}>
            Cho Chuyển Đổi Số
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
            maxWidth: 560,
          }}
        >
          Với hơn 5 năm kinh nghiệm và 100+ dự án thành công, Epsilon Technology Solutions là đối
          tác đáng tin cậy để biến ý tưởng thành hiện thực.
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Stack spacing={4} sx={{ mt: 2 }}>
          {FEATURES.map((feature, index) => (
            <m.div
              key={feature.title}
              variants={varFade().inUp}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Stack direction="row" spacing={3}>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 2,
                    backgroundColor: alpha(theme.palette.primary.main, 0.08),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Iconify icon={feature.icon} width={24} sx={{ color: 'primary.main' }} />
                </Box>

                <Stack spacing={1}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      color: 'text.primary',
                      lineHeight: 1.4,
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.description}
                  </Typography>
                </Stack>
              </Stack>
            </m.div>
          ))}
        </Stack>
      </m.div>
    </Stack>
  );

  const renderVisual = (
    <m.div variants={varFade().inLeft}>
      <Box
        sx={{
          position: 'relative',
          height: { xs: 400, md: 600 },
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        {/* Main expertise card */}
        <m.div variants={varFade().inUp} transition={{ delay: 0.2 }}>
          <Box
            sx={{
              flex: 1,
              borderRadius: 3,
              backgroundColor: 'background.paper',
              border: `1px solid ${alpha(theme.palette.grey[300], 0.4)}`,
              boxShadow: `0 20px 60px ${alpha(theme.palette.grey[900], 0.08)}`,
              p: 4,
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 3,
                mx: 'auto',
              }}
            >
              <Iconify icon="eva:code-outline" width={40} sx={{ color: 'primary.main' }} />
            </Box>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                color: 'text.primary',
                textAlign: 'center',
                mb: 3,
              }}
            >
              Technical Expertise
            </Typography>

            <Stack spacing={3}>
              {EXPERTISE.map((skill, index) => (
                <Box key={skill.title}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 1 }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      {skill.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {skill.percentage}%
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      height: 8,
                      borderRadius: 1,
                      backgroundColor: alpha(theme.palette.grey[300], 0.4),
                      overflow: 'hidden',
                    }}
                  >
                    <m.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.percentage}%` }}
                      transition={{ duration: 1.5, delay: 0.5 + index * 0.2 }}
                      style={{
                        height: '100%',
                        background: `linear-gradient(90deg, ${skill.color} 0%, ${alpha(
                          skill.color,
                          0.7
                        )} 100%)`,
                        borderRadius: 4,
                      }}
                    />
                  </Box>

                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    {skill.skills.map((tech) => (
                      <Typography
                        key={tech}
                        variant="caption"
                        sx={{
                          px: 1,
                          py: 0.5,
                          borderRadius: 1,
                          backgroundColor: alpha(skill.color, 0.1),
                          color: skill.color,
                          fontSize: '0.75rem',
                          fontWeight: 500,
                        }}
                      >
                        {tech}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Box>
        </m.div>

        {/* Stats grid */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          {[
            { icon: 'eva:award-outline', value: '100+', label: 'Projects' },
            { icon: 'eva:people-outline', value: '50+', label: 'Clients' },
            { icon: 'eva:star-outline', value: '5★', label: 'Rating' },
          ].map((stat, index) => (
            <Grid key={stat.label} xs={4}>
              <m.div variants={varFade().inUp} transition={{ delay: 0.8 + index * 0.1 }}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    backgroundColor: alpha(theme.palette.grey[50], 0.8),
                    border: `1px solid ${alpha(theme.palette.grey[200], 0.5)}`,
                    textAlign: 'center',
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 1.5,
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <Iconify icon={stat.icon} width={20} sx={{ color: 'primary.main' }} />
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      lineHeight: 1,
                      mb: 0.5,
                    }}
                  >
                    {stat.value}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.75rem',
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </m.div>
            </Grid>
          ))}
        </Box>
      </Box>
    </m.div>
  );

  return (
    <Box
      sx={{
        py: { xs: 20, md: 32 },
        backgroundColor: 'background.paper',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container component={MotionViewport} maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 8, md: 12 }} alignItems="center">
          <Grid xs={12} md={6}>
            {renderDescription}
          </Grid>

          <Grid xs={12} md={6}>
            {renderVisual}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
 