'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Link from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
import Logo from 'src/components/logo';
// locales
// import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

const FOOTER_LINKS = [
  {
    title: 'Dịch Vụ',
    links: [
      'Web Development',
      'Mobile Apps',
      'Cloud Solutions',
      'AI & Machine Learning',
      'DevOps & CI/CD',
      'Technical Consulting',
    ],
  },
  {
    title: 'Công Ty',
    links: ['Về Epsilon', 'Team', 'Careers', 'Case Studies', 'Blog', 'Partners'],
  },
  {
    title: 'Hỗ Trợ',
    links: ['Documentation', 'FAQ', 'Support Center', 'Community', 'API Reference', 'Status Page'],
  },
];

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    icon: 'eva:linkedin-fill',
    url: '#',
    color: '#0077B5',
  },
  {
    name: 'GitHub',
    icon: 'eva:github-fill',
    url: '#',
    color: '#333333',
  },
  {
    name: 'Twitter',
    icon: 'eva:twitter-fill',
    url: '#',
    color: '#1DA1F2',
  },
  {
    name: 'Email',
    icon: 'eva:email-fill',
    url: 'mailto:hello@epsilon.tech',
    color: '#EA4335',
  },
];

const CONTACT_INFO = [
  {
    label: 'Địa chỉ',
    value: 'District 1, Ho Chi Minh City, Vietnam',
    icon: 'eva:pin-fill',
  },
  {
    label: 'Email',
    value: 'hello@epsilon.tech',
    icon: 'eva:email-fill',
  },
  {
    label: 'Điện thoại',
    value: '+84 (0) 123 456 789',
    icon: 'eva:phone-fill',
  },
];

// ----------------------------------------------------------------------

export default function EpsilonFooter() {
  const theme = useTheme();

  const renderDescription = (
    <Stack spacing={3}>
      <m.div variants={varFade().inUp}>
        <Logo sx={{ width: 48, height: 48 }} />
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: 'text.primary',
            mb: 2,
          }}
        >
          Epsilon Technology Solutions
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            lineHeight: 1.7,
            maxWidth: 400,
          }}
        >
          Transforming ideas into digital excellence. Chúng tôi tạo ra những giải pháp công nghệ
          cutting-edge để thúc đẩy sự phát triển của doanh nghiệp.
        </Typography>
      </m.div>

      {/* Contact Info */}
      <m.div variants={varFade().inUp}>
        <Stack spacing={2}>
          {CONTACT_INFO.map((contact) => (
            <Stack key={contact.label} direction="row" spacing={1.5} alignItems="center">
              <Iconify
                icon={contact.icon}
                width={18}
                sx={{ color: 'primary.main', flexShrink: 0 }}
              />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                <Box component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  {contact.label}:
                </Box>{' '}
                {contact.value}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </m.div>

      {/* Social Links */}
      <m.div variants={varFade().inUp}>
        <Stack direction="row" spacing={1}>
          {SOCIAL_LINKS.map((social) => (
            <IconButton
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                width: 44,
                height: 44,
                backgroundColor: alpha(social.color, 0.08),
                border: `1px solid ${alpha(social.color, 0.16)}`,
                color: social.color,
                '&:hover': {
                  backgroundColor: alpha(social.color, 0.16),
                  transform: 'translateY(-2px)',
                  boxShadow: `0 8px 24px ${alpha(social.color, 0.24)}`,
                },
              }}
            >
              <Iconify icon={social.icon} width={20} />
            </IconButton>
          ))}
        </Stack>
      </m.div>
    </Stack>
  );

  const renderLinks = (
    <Grid container spacing={4}>
      {FOOTER_LINKS.map((section) => (
        <Grid key={section.title} xs={12} sm={4}>
          <m.div variants={varFade().inUp}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                mb: 3,
              }}
            >
              {section.title}
            </Typography>

            <Stack spacing={2}>
              {section.links.map((link) => (
                <Link
                  key={link}
                  href="#"
                  underline="none"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.95rem',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      color: 'primary.main',
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  {link}
                </Link>
              ))}
            </Stack>
          </m.div>
        </Grid>
      ))}
    </Grid>
  );

  const renderNewsletter = (
    <m.div variants={varFade().inUp}>
      <Box
        sx={{
          p: 4,
          borderRadius: 3,
          background: `linear-gradient(135deg, ${alpha(
            theme.palette.primary.main,
            0.08
          )} 0%, ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
          border: `1px solid ${alpha(theme.palette.primary.main, 0.16)}`,
        }}
      >
        <Stack spacing={3}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              textAlign: 'center',
            }}
          >
            Nhận Tin Công Nghệ Mới Nhất
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              textAlign: 'center',
              lineHeight: 1.6,
            }}
          >
            Subscribe để nhận updates về technology trends, industry insights và những dự án mới của
            Epsilon.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Box
              component="input"
              placeholder="Enter your email..."
              sx={{
                flex: 1,
                px: 2,
                py: 1.5,
                borderRadius: 2,
                border: `1px solid ${alpha(theme.palette.grey[400], 0.48)}`,
                backgroundColor: 'background.paper',
                fontSize: '0.95rem',
                '&:focus': {
                  outline: 'none',
                  borderColor: 'primary.main',
                },
              }}
            />

            <IconButton
              sx={{
                width: 48,
                height: 48,
                backgroundColor: 'primary.main',
                color: 'common.white',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                  transform: 'translateY(-2px)',
                  boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.32)}`,
                },
              }}
            >
              <Iconify icon="eva:arrow-forward-fill" width={20} />
            </IconButton>
          </Stack>
        </Stack>
      </Box>
    </m.div>
  );

  const renderCopyright = (
    <Box
      sx={{
        pt: 4,
        pb: 2,
        textAlign: 'center',
      }}
    >
      <Divider sx={{ mb: 4, borderColor: alpha(theme.palette.grey[500], 0.16) }} />

      <m.div variants={varFade().inUp}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            © {new Date().getFullYear()} Epsilon Technology Solutions. All rights reserved.
          </Typography>

          <Stack direction="row" spacing={3}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link
                key={item}
                href="#"
                variant="body2"
                underline="none"
                sx={{
                  color: 'text.secondary',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                {item}
              </Link>
            ))}
          </Stack>
        </Stack>
      </m.div>
    </Box>
  );

  return (
    <Box
      component="footer"
      sx={{
        pt: { xs: 12, md: 20 },
        backgroundColor: alpha(theme.palette.grey[900], 0.96),
        color: 'common.white',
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
            radial-gradient(ellipse at top left, ${alpha(
              theme.palette.primary.main,
              0.06
            )} 0%, transparent 50%),
            radial-gradient(ellipse at bottom right, ${alpha(
              theme.palette.secondary.main,
              0.06
            )} 0%, transparent 50%)
          `,
          zIndex: 0,
        },
      }}
    >
      <Container component={MotionViewport} maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 8, md: 12 }}>
          {/* Company Info */}
          <Grid xs={12} md={4}>
            {renderDescription}
          </Grid>

          {/* Links */}
          <Grid xs={12} md={5}>
            {renderLinks}
          </Grid>

          {/* Newsletter */}
          <Grid xs={12} md={3}>
            {renderNewsletter}
          </Grid>
        </Grid>

        {renderCopyright}
      </Container>
    </Box>
  );
}
