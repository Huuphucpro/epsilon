'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
// import Card from '@mui/material/Card';
import Grid from '@mui/material/Unstable_Grid2';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
// components
import NavHeader from 'src/components/nav-header/nav-header';
import { SettingsDrawer } from 'src/components/settings';
import SettingsButton from 'src/components/settings/settings-button';
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

const SERVICES_DETAIL = [
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Modern & Scalable Web Solutions',
    description:
      'Phát triển website và ứng dụng web hiện đại với công nghệ tiên tiến nhất, đảm bảo hiệu suất cao và trải nghiệm người dùng tối ưu.',
    icon: 'eva:code-outline',
    color: '#00A76F',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80',
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL'],
    features: [
      'Responsive Design cho mọi thiết bị',
      'SEO Optimization tối ưu',
      'Performance tốc độ cao',
      'Security bảo mật cao cấp',
      'Progressive Web App (PWA)',
      'Real-time Updates',
    ],
    process: [
      { step: 'Discovery & Planning', description: 'Phân tích yêu cầu và lập kế hoạch chi tiết' },
      { step: 'Design & Prototyping', description: 'Thiết kế UI/UX và tạo prototype tương tác' },
      { step: 'Development', description: 'Phát triển frontend và backend' },
      { step: 'Testing & QA', description: 'Kiểm thử toàn diện và đảm bảo chất lượng' },
      { step: 'Deployment', description: 'Triển khai và launch sản phẩm' },
      { step: 'Maintenance', description: 'Bảo trì và hỗ trợ liên tục' },
    ],
    pricing: {
      basic: {
        name: 'Basic',
        price: '15M',
        features: ['Landing Page', 'Responsive Design', '3 tháng hỗ trợ'],
      },
      standard: {
        name: 'Standard',
        price: '35M',
        features: ['Multi-page Website', 'CMS Integration', 'SEO', '6 tháng hỗ trợ'],
      },
      premium: {
        name: 'Premium',
        price: '65M',
        features: ['Web Application', 'Custom Features', 'API Integration', '12 tháng hỗ trợ'],
      },
    },
  },
  {
    id: 'mobile-development',
    title: 'Mobile App Development',
    subtitle: 'Cross-Platform Mobile Solutions',
    description:
      'Phát triển ứng dụng di động đa nền tảng với hiệu suất native, hỗ trợ cả iOS và Android từ một codebase duy nhất.',
    icon: 'eva:smartphone-outline',
    color: '#FF5630',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80',
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'AWS Amplify'],
    features: [
      'Cross-platform Development',
      'Native Performance',
      'Push Notifications',
      'Offline Capability',
      'Real-time Synchronization',
      'App Store Optimization',
    ],
    process: [
      { step: 'Strategy & Consulting', description: 'Tư vấn chiến lược và định hướng phát triển' },
      { step: 'UI/UX Design', description: 'Thiết kế giao diện thân thiện với mobile' },
      { step: 'Development', description: 'Phát triển app với framework tối ưu' },
      { step: 'Testing', description: 'Test trên nhiều thiết bị và OS' },
      { step: 'App Store Submission', description: 'Hỗ trợ đăng ký lên App Store/Play Store' },
      { step: 'Post-launch Support', description: 'Hỗ trợ và cập nhật sau khi launch' },
    ],
    pricing: {
      basic: {
        name: 'Basic',
        price: '25M',
        features: ['Simple App', 'Basic Features', '3 tháng hỗ trợ'],
      },
      standard: {
        name: 'Standard',
        price: '55M',
        features: ['Full-featured App', 'API Integration', 'Push Notifications', '6 tháng hỗ trợ'],
      },
      premium: {
        name: 'Premium',
        price: '95M',
        features: ['Enterprise App', 'Advanced Features', 'Custom Integrations', '12 tháng hỗ trợ'],
      },
    },
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions',
    subtitle: 'Scalable Cloud Infrastructure',
    description:
      'Thiết kế và triển khai giải pháp cloud computing với khả năng mở rộng linh hoạt, bảo mật cao và tối ưu chi phí.',
    icon: 'eva:cloud-upload-outline',
    color: '#1877F2',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform'],
    features: [
      'Auto Scaling',
      'High Availability',
      'Disaster Recovery',
      'Cost Optimization',
      'Security Compliance',
      'Monitoring & Analytics',
    ],
    process: [
      { step: 'Assessment', description: 'Đánh giá hạ tầng hiện tại và nhu cầu' },
      { step: 'Architecture Design', description: 'Thiết kế kiến trúc cloud tối ưu' },
      { step: 'Migration Planning', description: 'Lập kế hoạch di chuyển an toàn' },
      { step: 'Implementation', description: 'Triển khai và cấu hình hệ thống' },
      { step: 'Optimization', description: 'Tối ưu hóa hiệu suất và chi phí' },
      { step: 'Ongoing Management', description: 'Quản lý và vận hành liên tục' },
    ],
    pricing: {
      basic: {
        name: 'Basic',
        price: '20M',
        features: ['Basic Migration', 'Standard Setup', '3 tháng hỗ trợ'],
      },
      standard: {
        name: 'Standard',
        price: '45M',
        features: ['Full Migration', 'Optimization', 'Monitoring', '6 tháng hỗ trợ'],
      },
      premium: {
        name: 'Premium',
        price: '85M',
        features: ['Enterprise Solution', 'Custom Architecture', 'DevOps Setup', '12 tháng hỗ trợ'],
      },
    },
  },
];

// ----------------------------------------------------------------------

export default function ServicesView() {
  const theme = useTheme();
  const { t } = useLocales();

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
              {t('services.pageTitle')}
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
              {t('services.pageDescription')}
            </Typography>
          </m.div>
        </Stack>
      </Container>
    </Box>
  );

  const renderService = (service: any, index: number) => (
    <Box
      key={service.id}
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor:
          index % 2 === 0 ? 'background.default' : alpha(theme.palette.grey[100], 0.4),
      }}
    >
      <Container component={MotionViewport}>
        <Grid
          container
          spacing={8}
          alignItems="center"
          direction={index % 2 === 0 ? 'row' : 'row-reverse'}
        >
          <Grid xs={12} md={6}>
            <m.div variants={varFade().inLeft}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: `0 20px 60px ${alpha(theme.palette.grey[900], 0.16)}`,
                }}
              >
                <Box
                  component="img"
                  src={service.image}
                  alt={service.title}
                  sx={{
                    width: '100%',
                    height: { xs: 300, md: 400 },
                    objectFit: 'cover',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: `linear-gradient(135deg, ${alpha(service.color, 0.2)} 0%, ${alpha(
                      service.color,
                      0.1
                    )} 100%)`,
                  }}
                />
              </Box>
            </m.div>
          </Grid>

          <Grid xs={12} md={6}>
            <Stack spacing={5}>
              <m.div variants={varFade().inRight}>
                <Stack spacing={3}>
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '16px',
                      backgroundColor: alpha(service.color, 0.08),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Iconify icon={service.icon} width={32} sx={{ color: service.color }} />
                  </Box>

                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      color: 'text.primary',
                      lineHeight: 1.3,
                    }}
                  >
                    {service.title}
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{
                      color: service.color,
                      fontWeight: 600,
                    }}
                  >
                    {service.subtitle}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.8,
                    }}
                  >
                    {service.description}
                  </Typography>
                </Stack>
              </m.div>

              <m.div variants={varFade().inRight}>
                <Stack spacing={2}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    Công nghệ sử dụng
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ gap: 1 }}>
                    {service.technologies.map((tech: string) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        sx={{
                          backgroundColor: alpha(service.color, 0.08),
                          color: service.color,
                          fontWeight: 600,
                          borderColor: alpha(service.color, 0.2),
                          border: '1px solid',
                        }}
                      />
                    ))}
                  </Stack>
                </Stack>
              </m.div>

              <m.div variants={varFade().inRight}>
                <Stack spacing={2}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    Tính năng chính
                  </Typography>
                  <List dense>
                    {service.features.slice(0, 4).map((feature: string) => (
                      <ListItem key={feature} sx={{ py: 0.5, px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 24 }}>
                          <Iconify
                            icon="eva:checkmark-circle-2-fill"
                            width={16}
                            sx={{ color: service.color }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={feature}
                          primaryTypographyProps={{
                            variant: 'body2',
                            color: 'text.secondary',
                            fontWeight: 500,
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Stack>
              </m.div>

              <m.div variants={varFade().inRight}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<Iconify icon="eva:arrow-forward-outline" />}
                    sx={{
                      py: 1.5,
                      px: 3,
                      borderRadius: 2,
                      fontWeight: 600,
                      backgroundColor: service.color,
                      '&:hover': {
                        backgroundColor: alpha(service.color, 0.8),
                      },
                    }}
                  >
                    Tìm hiểu thêm
                  </Button>

                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<Iconify icon="eva:message-circle-outline" />}
                    sx={{
                      py: 1.5,
                      px: 3,
                      borderRadius: 2,
                      fontWeight: 600,
                      borderColor: alpha(service.color, 0.5),
                      color: service.color,
                      '&:hover': {
                        borderColor: service.color,
                        backgroundColor: alpha(service.color, 0.04),
                      },
                    }}
                  >
                    Tư vấn miễn phí
                  </Button>
                </Stack>
              </m.div>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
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
              Sẵn sàng bắt đầu dự án?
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
              Liên hệ với chúng tôi ngay hôm nay để được tư vấn miễn phí và nhận báo giá chi tiết
              cho dự án của bạn.
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
              <Button
                variant="contained"
                size="large"
                startIcon={<Iconify icon="eva:phone-outline" />}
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
                Liên hệ ngay
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<Iconify icon="eva:folder-outline" />}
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
                Xem portfolio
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

      {SERVICES_DETAIL.map((service, index) => renderService(service, index))}

      {renderCTA}

      <SettingsButton />
      <SettingsDrawer />
    </Box>
  );
}
