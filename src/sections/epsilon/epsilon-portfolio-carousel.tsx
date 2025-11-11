'use client';

import { useRef } from 'react';
import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Rating from '@mui/material/Rating';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
// carousel
import Carousel, { CarouselArrows, useCarousel } from 'src/components/carousel';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  duration: string;
  rating: number;
  testimonial: string;
  clientAvatar: string;
  team: string[];
  results: Array<{ label: string; value: string }>;
  link: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: '1',
    title: 'E-commerce Platform Redesign',
    client: 'TechStore Vietnam',
    category: 'Web Development',
    description:
      'Comprehensive redesign of e-commerce platform with modern UI/UX, resulting in 150% increase in conversions and improved user experience.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
    duration: '4 months',
    rating: 4.9,
    testimonial:
      'Exceptional work! The new platform exceeded our expectations and significantly boosted our sales.',
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    team: [
      'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80',
    ],
    results: [
      { label: 'Conversion Rate', value: '+150%' },
      { label: 'Page Load Speed', value: '+85%' },
      { label: 'User Satisfaction', value: '4.9/5' },
    ],
    link: 'https://example.com',
  },
  {
    id: '2',
    title: 'Mobile Banking Application',
    client: 'VietBank Digital',
    category: 'Mobile Development',
    description:
      'Secure and intuitive mobile banking app with advanced features like biometric authentication and real-time notifications.',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&q=80',
    technologies: ['React Native', 'Firebase', 'Node.js', 'PostgreSQL'],
    duration: '6 months',
    rating: 4.8,
    testimonial:
      'Outstanding mobile app that our customers love. Security and user experience are top-notch.',
    clientAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&q=80',
    team: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80',
    ],
    results: [
      { label: 'User Adoption', value: '+200%' },
      { label: 'Security Score', value: '100%' },
      { label: 'App Store Rating', value: '4.8/5' },
    ],
    link: 'https://example.com',
  },
  {
    id: '3',
    title: 'AI-Powered Analytics Dashboard',
    client: 'DataInsights Corp',
    category: 'AI & Machine Learning',
    description:
      'Advanced analytics dashboard with machine learning capabilities for predictive insights and automated reporting.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    technologies: ['Python', 'TensorFlow', 'React', 'D3.js'],
    duration: '8 months',
    rating: 5.0,
    testimonial:
      'Revolutionary dashboard that transformed how we analyze our business data. The AI predictions are incredibly accurate.',
    clientAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80',
    team: [
      'https://images.unsplash.com/photo-1507101105822-7472b28e22ac?w=150&q=80',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&q=80',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80',
    ],
    results: [
      { label: 'Data Processing', value: '+300%' },
      { label: 'Prediction Accuracy', value: '95%' },
      { label: 'Time Savings', value: '75%' },
    ],
    link: 'https://example.com',
  },
  {
    id: '4',
    title: 'Cloud Infrastructure Migration',
    client: 'Enterprise Solutions Ltd',
    category: 'Cloud & DevOps',
    description:
      'Complete migration of legacy systems to modern cloud infrastructure with improved scalability and reduced costs.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    duration: '5 months',
    rating: 4.7,
    testimonial:
      'Seamless migration with zero downtime. Our infrastructure is now more reliable and cost-effective.',
    clientAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&q=80',
    team: [
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&q=80',
    ],
    results: [
      { label: 'Cost Reduction', value: '-40%' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Scalability', value: '+500%' },
    ],
    link: 'https://example.com',
  },
];

// ----------------------------------------------------------------------

export default function EpsilonPortfolioCarousel() {
  const theme = useTheme();
  const carouselRef = useRef(null);

  const carousel = useCarousel({
    slidesToShow: 1,
  });

  const renderHeader = (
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
          PORTFOLIO SHOWCASE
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
            mb: 3,
          }}
        >
          Success Stories
          <br />
          <Box component="span" sx={{ color: 'primary.main' }}>
            & Client Results
          </Box>
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography
          variant="h6"
          sx={{
            color: 'text.secondary',
            fontWeight: 400,
            maxWidth: 600,
            mx: 'auto',
            lineHeight: 1.6,
          }}
        >
          Explore our portfolio of innovative solutions that have helped businesses transform their
          digital presence and achieve remarkable results.
        </Typography>
      </m.div>
    </Stack>
  );

  const renderPortfolioItem = (item: PortfolioItem, index: number) => (
    <Box key={item.id} sx={{ px: 1 }}>
      <m.div variants={varFade().inUp} transition={{ delay: 0.1 + index * 0.1 }}>
        <Card
          sx={{
            height: '100%',
            backgroundColor: 'background.paper',
            border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
            boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: `0 16px 48px ${alpha(theme.palette.grey[900], 0.16)}`,
            },
          }}
        >
          <Box sx={{ position: 'relative', overflow: 'hidden' }}>
            <CardMedia
              component="img"
              height="240"
              image={item.image}
              alt={item.title}
              sx={{
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            />

            <Box
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                zIndex: 1,
              }}
            >
              <Chip
                label={item.category}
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
                zIndex: 1,
              }}
            >
              <AvatarGroup
                max={3}
                sx={{ '& .MuiAvatar-root': { width: 32, height: 32, border: '2px solid white' } }}
              >
                {item.team.map((avatar: string, idx: number) => (
                  <Avatar key={idx} src={avatar} alt={`Team member ${idx + 1}`} />
                ))}
              </AvatarGroup>
            </Box>
          </Box>

          <CardContent
            sx={{ p: 3, height: 'calc(100% - 240px)', display: 'flex', flexDirection: 'column' }}
          >
            <Stack spacing={2} sx={{ flexGrow: 1 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.3 }}
                >
                  {item.title}
                </Typography>
                <Rating value={item.rating} precision={0.1} size="small" readOnly />
              </Stack>

              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                {item.client}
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
                {item.description}
              </Typography>

              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
                {item.technologies.slice(0, 3).map((tech: string) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    variant="outlined"
                    sx={{ fontSize: '0.75rem' }}
                  />
                ))}
                {item.technologies.length > 3 && (
                  <Chip
                    label={`+${item.technologies.length - 3}`}
                    size="small"
                    variant="outlined"
                    sx={{ fontSize: '0.75rem' }}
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
                <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
                  <Avatar src={item.clientAvatar} sx={{ width: 32, height: 32 }} />
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', fontStyle: 'italic', lineHeight: 1.4 }}
                  >
                    &ldquo;{item.testimonial}&rdquo;
                  </Typography>
                </Stack>
              </Box>

              <Stack direction="row" spacing={4} sx={{ mt: 'auto' }}>
                {item.results.slice(0, 2).map((result: { label: string; value: string }) => (
                  <Stack key={result.label} alignItems="center" spacing={0.5}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: 'success.main' }}>
                      {result.value}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: 'text.secondary', textAlign: 'center' }}
                    >
                      {result.label}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>

            <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<Iconify icon="eva:external-link-outline" />}
                sx={{ flex: 1 }}
              >
                View Details
              </Button>
              <Button
                variant="contained"
                size="small"
                startIcon={<Iconify icon="eva:arrow-forward-outline" />}
                sx={{ flex: 1 }}
              >
                Live Demo
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </m.div>
    </Box>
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
        {renderHeader}

        <Box sx={{ position: 'relative' }}>
          <CarouselArrows
            filled
            shape="rounded"
            onNext={carousel.onNext}
            onPrev={carousel.onPrev}
            leftButtonProps={{
              sx: {
                left: -16,
                opacity: 0.8,
                '&:hover': { opacity: 1 },
              },
            }}
            rightButtonProps={{
              sx: {
                right: -16,
                opacity: 0.8,
                '&:hover': { opacity: 1 },
              },
            }}
          >
            <Carousel ref={carouselRef} {...carousel.carouselSettings}>
              {PORTFOLIO_ITEMS.map((item, index) => renderPortfolioItem(item, index))}
            </Carousel>
          </CarouselArrows>
        </Box>

        <m.div variants={varFade().inUp}>
          <Stack alignItems="center" sx={{ mt: 12 }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<Iconify icon="eva:folder-outline" />}
              sx={{
                py: 2,
                px: 4,
                fontSize: '1rem',
                fontWeight: 600,
              }}
            >
              View Complete Portfolio
            </Button>
          </Stack>
        </m.div>
      </Container>
    </Box>
  );
}
