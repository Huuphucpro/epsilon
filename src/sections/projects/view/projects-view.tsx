'use client';

import { useState } from 'react';
import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Grid from '@mui/material/Unstable_Grid2';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Rating from '@mui/material/Rating';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
// components
import NavHeader from 'src/components/nav-header/nav-header';
import { SettingsDrawer } from 'src/components/settings';
import SettingsButton from 'src/components/settings/settings-button';
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

const FEATURED_PROJECTS = [
  {
    id: '1',
    title: 'EcoMart - Nền tảng E-commerce Xanh',
    category: 'ecommerce',
    client: 'GreenTech Vietnam',
    description:
      'Xây dựng nền tảng thương mại điện tử chuyên về sản phẩm thân thiện môi trường với tính năng AI recommendation và blockchain traceability.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    technologies: ['React', 'Node.js', 'MongoDB', 'Blockchain', 'AI/ML'],
    duration: '8 tháng',
    team: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    ],
    results: [
      { metric: 'Tăng trưởng doanh thu', value: '+340%' },
      { metric: 'Người dùng hoạt động', value: '50K+' },
      { metric: 'Tỷ lệ chuyển đổi', value: '8.5%' },
    ],
    rating: 4.9,
    testimonial:
      'Epsilon đã giúp chúng tôi xây dựng một nền tảng vượt trội với công nghệ tiên tiến.',
    clientAvatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    featured: true,
  },
  {
    id: '2',
    title: 'SmartHealth - Ứng dụng Y tế Thông minh',
    category: 'mobile',
    client: 'HealthCare Plus',
    description:
      'Phát triển ứng dụng y tế với AI chẩn đoán sơ bộ, telemedicine và quản lý hồ sơ bệnh án điện tử.',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80',
    technologies: ['React Native', 'Python', 'TensorFlow', 'AWS', 'FHIR'],
    duration: '10 tháng',
    team: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    ],
    results: [
      { metric: 'Bác sĩ sử dụng', value: '2,500+' },
      { metric: 'Bệnh nhân đăng ký', value: '100K+' },
      { metric: 'Độ chính xác AI', value: '94%' },
    ],
    rating: 4.8,
    testimonial: 'Ứng dụng đã cách mạng hóa cách chúng tôi chăm sóc bệnh nhân.',
    clientAvatar:
      'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face',
    featured: true,
  },
  {
    id: '3',
    title: 'EduTech Platform - Nền tảng Học tập Trực tuyến',
    category: 'web',
    client: 'Learning Innovation',
    description:
      'Xây dựng nền tảng học tập trực tuyến với AI personalization, live streaming và gamification.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&q=80',
    technologies: ['Vue.js', 'Laravel', 'Redis', 'WebRTC', 'Machine Learning'],
    duration: '6 tháng',
    team: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    ],
    results: [
      { metric: 'Học viên đăng ký', value: '25K+' },
      { metric: 'Khóa học hoàn thành', value: '85%' },
      { metric: 'Đánh giá trung bình', value: '4.7/5' },
    ],
    rating: 4.7,
    testimonial: 'Nền tảng đã thu hút hàng ngàn học viên với trải nghiệm xuất sắc.',
    clientAvatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    featured: false,
  },
  {
    id: '4',
    title: 'CloudOps - Hệ thống Quản lý Cloud',
    category: 'cloud',
    client: 'Enterprise Solutions',
    description:
      'Phát triển dashboard quản lý multi-cloud với monitoring, auto-scaling và cost optimization.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    technologies: ['React', 'Kubernetes', 'Terraform', 'Prometheus', 'Grafana'],
    duration: '12 tháng',
    team: [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    ],
    results: [
      { metric: 'Giảm chi phí cloud', value: '-45%' },
      { metric: 'Uptime đạt được', value: '99.9%' },
      { metric: 'Thời gian deploy', value: '-80%' },
    ],
    rating: 4.9,
    testimonial: 'Giải pháp cloud đã giúp chúng tôi tối ưu hóa hiệu quả vận hành.',
    clientAvatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    featured: false,
  },
  {
    id: '5',
    title: 'AI Vision - Hệ thống Nhận diện Thông minh',
    category: 'ai',
    client: 'Security Tech',
    description:
      'Phát triển hệ thống nhận diện khuôn mặt và hành vi với độ chính xác cao cho an ninh doanh nghiệp.',
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=600&q=80',
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'CUDA', 'Docker'],
    duration: '9 tháng',
    team: [
      'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    ],
    results: [
      { metric: 'Độ chính xác', value: '98.5%' },
      { metric: 'Thời gian phản hồi', value: '<100ms' },
      { metric: 'Giảm false positive', value: '-75%' },
    ],
    rating: 4.8,
    testimonial: 'Hệ thống AI đã nâng cao đáng kể hiệu quả an ninh của chúng tôi.',
    clientAvatar:
      'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face',
    featured: false,
  },
  {
    id: '6',
    title: 'FinTech Wallet - Ví điện tử Blockchain',
    category: 'mobile',
    client: 'Digital Bank',
    description:
      'Xây dựng ví điện tử với công nghệ blockchain, hỗ trợ đa loại tiền tệ và smart contracts.',
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&q=80',
    technologies: ['Flutter', 'Solidity', 'Ethereum', 'Node.js', 'MongoDB'],
    duration: '7 tháng',
    team: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    ],
    results: [
      { metric: 'Người dùng hoạt động', value: '75K+' },
      { metric: 'Giao dịch/ngày', value: '10K+' },
      { metric: 'Bảo mật', value: '100%' },
    ],
    rating: 4.6,
    testimonial: 'Ví blockchain đã mang lại trải nghiệm thanh toán hoàn toàn mới.',
    clientAvatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    featured: false,
  },
];

// ----------------------------------------------------------------------

export default function ProjectsView() {
  const theme = useTheme();
  const { t } = useLocales();
  const [currentTab, setCurrentTab] = useState('all');

  const PROJECT_CATEGORIES = [
    { label: t('projects.categories.all'), value: 'all' },
    { label: t('projects.categories.web'), value: 'web' },
    { label: t('projects.categories.mobile'), value: 'mobile' },
    { label: t('projects.categories.ecommerce'), value: 'ecommerce' },
    { label: t('projects.categories.ai'), value: 'ai' },
    { label: t('projects.categories.cloud'), value: 'cloud' },
  ];

  const filteredProjects =
    currentTab === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === currentTab);

  // const featuredProjects = FEATURED_PROJECTS.filter((project) => project.featured);

  const renderHero = (
    <Box
      sx={{
        position: 'relative',
        py: { xs: 8, md: 12 },
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(
          theme.palette.secondary.main,
          0.08
        )} 100%)`,
      }}
    >
      <Container component={MotionViewport}>
        <Stack spacing={5} sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
          <m.div variants={varFade().inUp}>
            <Typography
              variant="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.5rem', md: '4rem' },
                background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {t('projects.pageTitle')}
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Typography
              variant="h5"
              sx={{
                color: 'text.secondary',
                fontWeight: 400,
                lineHeight: 1.8,
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              {t('projects.pageDescription')}
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Stack
              direction="row"
              spacing={2}
              justifyContent="center"
              flexWrap="wrap"
              sx={{ gap: 1 }}
            >
              <Chip label={t('projects.stats.completed')} color="primary" />
              <Chip label={t('projects.stats.clients')} color="secondary" />
              <Chip label={t('projects.stats.experience')} variant="outlined" />
            </Stack>
          </m.div>
        </Stack>
      </Container>
    </Box>
  );

  const renderTabs = (
    <Container component={MotionViewport} sx={{ py: { xs: 6, md: 8 } }}>
      <m.div variants={varFade().inUp}>
        <Stack spacing={4} alignItems="center">
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              textAlign: 'center',
              color: 'text.primary',
            }}
          >
            {t('projects.categoriesTitle')}
          </Typography>

          <Tabs
            value={currentTab}
            onChange={(event, newValue) => setCurrentTab(newValue)}
            sx={{
              '& .MuiTab-root': {
                fontWeight: 600,
                minWidth: 100,
                px: 3,
              },
            }}
          >
            {PROJECT_CATEGORIES.map((category) => (
              <Tab key={category.value} label={category.label} value={category.value} />
            ))}
          </Tabs>
        </Stack>
      </m.div>
    </Container>
  );

  const renderProjectCard = (project: any, index: number) => (
    <Grid key={project.id} xs={12} md={6}>
      <m.div
        variants={varFade().inUp}
        transition={{ delay: 0.1 + index * 0.1 }}
        whileHover={{ y: -8 }}
      >
        <Card
          sx={{
            height: '100%',
            border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: `0 24px 48px ${alpha(theme.palette.grey[900], 0.12)}`,
            },
          }}
        >
          <Box sx={{ position: 'relative' }}>
            <CardMedia component="img" height="240" image={project.image} alt={project.title} />

            <Box
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
              }}
            >
              <Chip
                label={PROJECT_CATEGORIES.find((cat) => cat.value === project.category)?.label}
                size="small"
                sx={{
                  backgroundColor: alpha(theme.palette.primary.main, 0.9),
                  color: 'white',
                  fontWeight: 600,
                }}
              />
            </Box>

            <Box
              sx={{
                position: 'absolute',
                bottom: 16,
                left: 16,
              }}
            >
              <AvatarGroup
                max={3}
                sx={{ '& .MuiAvatar-root': { width: 32, height: 32, border: '2px solid white' } }}
              >
                {project.team.map((avatar: string, idx: number) => (
                  <Avatar key={idx} src={avatar} />
                ))}
              </AvatarGroup>
            </Box>
          </Box>

          <CardContent sx={{ p: 3 }}>
            <Stack spacing={3}>
              <Stack spacing={1}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  {project.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                  {project.client}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.6,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {project.description}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ gap: 0.5 }}>
                {project.technologies.slice(0, 3).map((tech: string) => (
                  <Chip key={tech} label={tech} size="small" variant="outlined" />
                ))}
                {project.technologies.length > 3 && (
                  <Chip
                    label={`+${project.technologies.length - 3}`}
                    size="small"
                    variant="outlined"
                  />
                )}
              </Stack>

              <Box
                sx={{
                  p: 2,
                  borderRadius: 1,
                  backgroundColor: alpha(theme.palette.grey[100], 0.5),
                  border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar src={project.clientAvatar} sx={{ width: 32, height: 32 }} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      fontStyle: 'italic',
                      lineHeight: 1.4,
                      flex: 1,
                    }}
                  >
                    &ldquo;{project.testimonial}&rdquo;
                  </Typography>
                  <Rating value={project.rating} precision={0.1} size="small" readOnly />
                </Stack>
              </Box>

              <Grid container spacing={3}>
                {project.results.slice(0, 2).map((result: any) => (
                  <Grid key={result.metric} xs={6}>
                    <Stack alignItems="center" spacing={0.5}>
                      <Typography variant="h6" sx={{ fontWeight: 800, color: 'success.main' }}>
                        {result.value}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: 'text.secondary', textAlign: 'center' }}
                      >
                        {result.metric}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>

              <Stack direction="row" spacing={2}>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Iconify icon="eva:external-link-outline" />}
                  sx={{ flex: 1 }}
                >
                  Chi tiết
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<Iconify icon="eva:play-circle-outline" />}
                  sx={{ flex: 1 }}
                >
                  Demo
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </m.div>
    </Grid>
  );

  const renderProjects = (
    <Container component={MotionViewport} sx={{ py: { xs: 6, md: 10 } }}>
      <Grid container spacing={4}>
        {filteredProjects.map((project, index) => renderProjectCard(project, index))}
      </Grid>

      {filteredProjects.length === 0 && (
        <m.div variants={varFade().inUp}>
          <Stack alignItems="center" spacing={3} sx={{ py: 8 }}>
            <Iconify icon="eva:folder-outline" width={64} sx={{ color: 'text.disabled' }} />
            <Typography variant="h6" sx={{ color: 'text.secondary' }}>
              Không tìm thấy dự án nào trong danh mục này
            </Typography>
          </Stack>
        </m.div>
      )}
    </Container>
  );

  const renderCTA = (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
        color: 'white',
      }}
    >
      <Container component={MotionViewport}>
        <Stack spacing={5} sx={{ textAlign: 'center', maxWidth: 600, mx: 'auto' }}>
          <m.div variants={varFade().inUp}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2rem', md: '2.5rem' },
                color: 'white',
              }}
            >
              Có dự án trong đầu?
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Typography
              variant="h6"
              sx={{
                color: alpha('#fff', 0.8),
                fontWeight: 400,
                lineHeight: 1.8,
              }}
            >
              Hãy để chúng tôi biến ý tưởng của bạn thành hiện thực. Liên hệ ngay để được tư vấn và
              báo giá chi tiết.
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
              <Button
                variant="contained"
                size="large"
                startIcon={<Iconify icon="eva:message-circle-outline" />}
                sx={{
                  py: 2,
                  px: 4,
                  borderRadius: 2,
                  fontSize: '1rem',
                  fontWeight: 600,
                  backgroundColor: 'white',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: alpha('#fff', 0.9),
                  },
                }}
              >
                Bắt đầu dự án
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<Iconify icon="eva:download-outline" />}
                sx={{
                  py: 2,
                  px: 4,
                  borderRadius: 2,
                  fontSize: '1rem',
                  fontWeight: 600,
                  borderColor: 'white',
                  color: 'white',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: alpha('#fff', 0.1),
                  },
                }}
              >
                Tải brochure
              </Button>
            </Stack>
          </m.div>
        </Stack>
      </Container>
    </Box>
  );

  return (
    <Box>
      <NavHeader />

      {renderHero}

      {renderTabs}

      {renderProjects}

      {renderCTA}

      <SettingsButton />
      <SettingsDrawer />
    </Box>
  );
}
