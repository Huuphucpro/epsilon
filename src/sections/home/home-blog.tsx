'use client';

import { m } from 'framer-motion';
import { Container, Typography, Stack, Card, Grid, Box, Chip, Avatar } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

const BLOG_POSTS = [
  {
    title: 'Modern React Development Best Practices',
    excerpt:
      'Explore the latest React patterns, hooks, and performance optimization techniques for building scalable applications.',
    image: '/assets/images/blog/react-best-practices.jpg',
    category: 'Frontend',
    readTime: '8 min read',
    publishDate: 'Dec 15, 2024',
    tags: ['React', 'JavaScript', 'Performance'],
    author: {
      name: 'Duong Minh Thuan',
      avatar: '/assets/images/avatar/avatar_1.jpg',
    },
    featured: true,
  },
  {
    title: 'Building Scalable .NET APIs',
    excerpt:
      'Learn how to design and implement robust RESTful APIs using .NET Core with proper architecture patterns.',
    image: '/assets/images/blog/dotnet-apis.jpg',
    category: 'Backend',
    readTime: '12 min read',
    publishDate: 'Dec 10, 2024',
    tags: ['.NET', 'API', 'Architecture'],
    author: {
      name: 'Duong Minh Thuan',
      avatar: '/assets/images/avatar/avatar_1.jpg',
    },
    featured: false,
  },
  {
    title: 'Database Optimization Strategies',
    excerpt:
      'Comprehensive guide to optimizing database performance with indexing, query optimization, and caching strategies.',
    image: '/assets/images/blog/database-optimization.jpg',
    category: 'Database',
    readTime: '10 min read',
    publishDate: 'Dec 5, 2024',
    tags: ['SQL', 'Performance', 'Optimization'],
    author: {
      name: 'Duong Minh Thuan',
      avatar: '/assets/images/avatar/avatar_1.jpg',
    },
    featured: false,
  },
  {
    title: 'Azure Cloud Migration Guide',
    excerpt:
      'Step-by-step guide to migrating applications to Azure with best practices for security and scalability.',
    image: '/assets/images/blog/azure-migration.jpg',
    category: 'Cloud',
    readTime: '15 min read',
    publishDate: 'Nov 28, 2024',
    tags: ['Azure', 'Cloud', 'Migration'],
    author: {
      name: 'Duong Minh Thuan',
      avatar: '/assets/images/avatar/avatar_1.jpg',
    },
    featured: true,
  },
  {
    title: 'Angular vs React: A Comprehensive Comparison',
    excerpt:
      'In-depth comparison of Angular and React frameworks to help you choose the right technology for your project.',
    image: '/assets/images/blog/angular-vs-react.jpg',
    category: 'Frontend',
    readTime: '14 min read',
    publishDate: 'Nov 20, 2024',
    tags: ['Angular', 'React', 'Comparison'],
    author: {
      name: 'Duong Minh Thuan',
      avatar: '/assets/images/avatar/avatar_1.jpg',
    },
    featured: false,
  },
  {
    title: 'Automated Testing with Selenium',
    excerpt:
      'Master automated testing techniques using Selenium WebDriver for reliable and maintainable test suites.',
    image: '/assets/images/blog/selenium-testing.jpg',
    category: 'Testing',
    readTime: '11 min read',
    publishDate: 'Nov 15, 2024',
    tags: ['Selenium', 'Testing', 'Automation'],
    author: {
      name: 'Duong Minh Thuan',
      avatar: '/assets/images/avatar/avatar_1.jpg',
    },
    featured: false,
  },
];

const getCategoryColor = (category: string, theme: any) => {
  const colors: { [key: string]: string } = {
    Frontend: theme.palette.primary.main,
    Backend: theme.palette.secondary.main,
    Database: theme.palette.warning.main,
    Cloud: theme.palette.info.main,
    Testing: theme.palette.success.main,
  };
  return colors[category] || theme.palette.grey[500];
};

export default function HomeBlog() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        position: 'relative',
        bgcolor: 'background.neutral',
        overflow: 'hidden',
      }}
    >
      {/* Background Decorations */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at 30% 30%, ${alpha(
            theme.palette.primary.main,
            0.03
          )} 0%, transparent 50%),
                      radial-gradient(circle at 70% 70%, ${alpha(
                        theme.palette.secondary.main,
                        0.03
                      )} 0%, transparent 50%)`,
        }}
      />

      <Container sx={{ position: 'relative' }}>
        <Stack spacing={3} sx={{ maxWidth: 720, mx: 'auto', textAlign: 'center', mb: 10 }}>
          <m.div variants={varFade().inUp}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              Latest Insights
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Typography
              variant="h5"
              sx={{ color: 'text.secondary', fontWeight: 400, lineHeight: 1.6 }}
            >
              Sharing knowledge and insights about modern software development, best practices, and
              emerging technologies
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              flexWrap="wrap"
              sx={{ gap: 1 }}
            >
              <Chip
                label="📚 Technical Articles"
                sx={{
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
              <Chip
                label="💡 Best Practices"
                sx={{
                  bgcolor: alpha(theme.palette.success.main, 0.08),
                  color: 'success.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
              <Chip
                label="🔧 Tutorials"
                sx={{
                  bgcolor: alpha(theme.palette.warning.main, 0.08),
                  color: 'warning.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            </Stack>
          </m.div>
        </Stack>

        <Grid container spacing={4}>
          {BLOG_POSTS.map((post, index) => (
            <Grid key={post.title} item xs={12} md={6} lg={post.featured ? 8 : 4}>
              <m.div variants={varFade().inUp} transition={{ delay: index * 0.1 }}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: 4,
                    overflow: 'hidden',
                    border: `1px solid ${alpha(theme.palette.grey[300], 0.1)}`,
                    background: `linear-gradient(145deg, 
                      ${alpha(theme.palette.background.paper, 0.8)} 0%, 
                      ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
                    backdropFilter: 'blur(20px)',
                    position: 'relative',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                      '& .blog-image': {
                        transform: 'scale(1.05)',
                      },
                    },
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {/* Blog Image */}
                  <Box
                    sx={{
                      position: 'relative',
                      height: post.featured ? 280 : 200,
                      overflow: 'hidden',
                      bgcolor: alpha(theme.palette.primary.main, 0.04),
                    }}
                  >
                    <Box
                      component="img"
                      className="blog-image"
                      src={post.image}
                      alt={post.title}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'all 0.4s ease',
                      }}
                      onError={(e) => {
                        // Fallback if image doesn't exist
                        e.currentTarget.style.display = 'none';
                      }}
                    />

                    {/* Featured Badge */}
                    {post.featured && (
                      <Chip
                        label="Featured"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 16,
                          left: 16,
                          bgcolor: alpha(theme.palette.warning.main, 0.9),
                          color: 'white',
                          fontWeight: 600,
                          borderRadius: 2,
                        }}
                      />
                    )}

                    {/* Category Badge */}
                    <Chip
                      label={post.category}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        bgcolor: alpha(getCategoryColor(post.category, theme), 0.9),
                        color: 'white',
                        fontWeight: 600,
                        borderRadius: 2,
                      }}
                    />
                  </Box>

                  {/* Blog Content */}
                  <Box sx={{ p: 4 }}>
                    <Stack spacing={3}>
                      {/* Title and Excerpt */}
                      <Stack spacing={2}>
                        <Typography
                          variant={post.featured ? 'h4' : 'h6'}
                          sx={{
                            fontWeight: 700,
                            lineHeight: 1.3,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {post.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            lineHeight: 1.6,
                            display: '-webkit-box',
                            WebkitLineClamp: post.featured ? 3 : 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {post.excerpt}
                        </Typography>
                      </Stack>

                      {/* Tags */}
                      <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ gap: 1 }}>
                        {post.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            sx={{
                              bgcolor: alpha(theme.palette.grey[500], 0.08),
                              color: 'text.secondary',
                              fontWeight: 500,
                              borderRadius: 1.5,
                              fontSize: '0.75rem',
                            }}
                          />
                        ))}
                      </Stack>

                      {/* Author and Meta */}
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar
                            src={post.author.avatar}
                            alt={post.author.name}
                            sx={{
                              width: 32,
                              height: 32,
                              border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                            }}
                          />
                          <Stack spacing={0.5}>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {post.author.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                              {post.publishDate}
                            </Typography>
                          </Stack>
                        </Stack>

                        <Stack direction="row" spacing={1} alignItems="center">
                          <Iconify
                            icon="eva:clock-outline"
                            width={16}
                            sx={{ color: 'text.disabled' }}
                          />
                          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                            {post.readTime}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Stack>
                  </Box>
                </Card>
              </m.div>
            </Grid>
          ))}
        </Grid>

        {/* Newsletter Subscription */}
        <m.div variants={varFade().inUp}>
          <Box sx={{ textAlign: 'center', mt: 10 }}>
            <Card
              sx={{
                p: 6,
                borderRadius: 4,
                background: `linear-gradient(135deg, 
                  ${alpha(theme.palette.primary.main, 0.08)} 0%, 
                  ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                backdropFilter: 'blur(20px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Background Pattern */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  opacity: 0.05,
                  background: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />

              <Stack spacing={3} alignItems="center" sx={{ position: 'relative' }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Iconify icon="eva:email-outline" width={40} sx={{ color: 'primary.main' }} />
                </Box>

                <Typography variant="h4" sx={{ fontWeight: 700, textAlign: 'center' }}>
                  Stay Updated with Latest Insights
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ color: 'text.secondary', textAlign: 'center', maxWidth: 600 }}
                >
                  Get notified about new articles, tutorials, and tech insights delivered to your
                  inbox
                </Typography>

                <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 3,
                      py: 1.5,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                      color: 'primary.main',
                    }}
                  >
                    <Iconify icon="eva:checkmark-circle-2-fill" width={20} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Weekly Tech Updates
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 3,
                      py: 1.5,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.success.main, 0.08),
                      color: 'success.main',
                    }}
                  >
                    <Iconify icon="eva:shield-checkmark-fill" width={20} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      No Spam Guaranteed
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </Card>
          </Box>
        </m.div>
      </Container>
    </Box>
  );
}
