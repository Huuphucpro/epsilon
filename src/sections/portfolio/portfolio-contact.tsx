'use client';

import { useState, useEffect } from 'react';
import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
// components
import { MotionViewport } from 'src/components/animate';
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

const CONTACT_INFO = [
  {
    label: 'Email',
    value: 'nhivo1604230@gmail.com',
    icon: 'material-symbols:mail-outline',
    href: 'mailto:nhivo1604230@gmail.com',
    status: 'active',
  },
  {
    label: 'Phone',
    value: '+84 837 885 985',
    icon: 'material-symbols:phone-enabled-outline',
    href: 'tel:0837885985',
    status: 'active',
  },
  {
    label: 'Location',
    value: 'Ho Chi Minh City, Vietnam',
    icon: 'material-symbols:location-on-outline',
    href: null,
    status: 'online',
  },
];

const TECH_STACK = [
  { name: 'Node.js', level: 95, color: '#68a063', icon: 'logos:nodejs-icon' },
  { name: 'React', level: 90, color: '#61dafb', icon: 'logos:react' },
  { name: 'TypeScript', level: 88, color: '#3178c6', icon: 'logos:typescript-icon' },
  { name: 'MongoDB', level: 85, color: '#47a248', icon: 'logos:mongodb-icon' },
  { name: 'Docker', level: 80, color: '#2496ed', icon: 'logos:docker-icon' },
  { name: 'AWS', level: 75, color: '#ff9900', icon: 'logos:aws' },
];

const SOCIAL_PLATFORMS = [
  {
    name: 'GitHub',
    icon: 'mdi:github',
    url: 'https://github.com/nhiv0',
    color: '#fff',
    command: 'git clone',
  },
  {
    name: 'LinkedIn',
    icon: 'mdi:linkedin',
    url: 'https://www.linkedin.com/in/nhi-v%C3%B5-8182aa288/',
    color: '#0a66c2',
    command: 'connect --professional',
  },
  {
    name: 'Facebook',
    icon: 'mdi:facebook',
    url: 'https://www.facebook.com/nhitherealest/',
    color: '#1877f2',
    command: 'social --network',
  },
];

const API_STATUS = [
  { service: 'Email API', status: 'operational', uptime: '99.9%' },
  { service: 'Contact Form', status: 'operational', uptime: '100%' },
  { service: 'Response Time', status: 'optimal', uptime: '< 24h' },
];

const CODE_SNIPPET = `const developer = {
  name: "Võ Trúc Nhi",
  role: "NodeJS Engineer",
  experience: "3+ years",
  location: "Ho Chi Minh City",
  
  skills: [
    "Backend Development",
    "System Architecture", 
    "API Design",
    "Database Optimization"
  ],
  
  contact: async () => {
    return await sendMessage();
  }
};`;

// ----------------------------------------------------------------------

export default function PortfolioContact() {
  const theme = useTheme();
  const { t } = useLocales();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    subscribe: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Typewriter effect
  useEffect(() => {
    const text = '> Hello, World! Ready to collaborate?';
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setTypewriterText(text.slice(0, index + 1));
        index += 1;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  // Clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleInputChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '', subscribe: false });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <>
      <GlobalStyles
        styles={{
          '@keyframes blink': {
            '0%, 50%': { opacity: 1 },
            '51%, 100%': { opacity: 0 },
          },
          '@keyframes pulse': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0.5 },
          },
          '@keyframes slideUp': {
            '0%': { transform: 'translateY(100px)', opacity: 0 },
            '100%': { transform: 'translateY(0)', opacity: 1 },
          },
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-10px)' },
          },
          '@keyframes matrix': {
            '0%': { transform: 'translateY(-100%)', opacity: 0 },
            '50%': { opacity: 1 },
            '100%': { transform: 'translateY(100vh)', opacity: 0 },
          },
        }}
      />
      <Box
        sx={{
          minHeight: '100vh',
          py: { xs: 8, md: 16 },
          position: 'relative',
          background: `linear-gradient(135deg, 
            ${theme.palette.grey[900]} 0%, 
            ${theme.palette.grey[800]} 50%,
            ${theme.palette.grey[900]} 100%)`,
          color: theme.palette.common.white,
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                ${alpha(theme.palette.primary.main, 0.03)} 2px,
                ${alpha(theme.palette.primary.main, 0.03)} 4px
              )
            `,
            pointerEvents: 'none',
          },
        }}
      >
        {/* Matrix Effect */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
            '&::after': {
              content: '"010110100101"',
              position: 'absolute',
              top: 0,
              left: '10%',
              color: alpha(theme.palette.primary.main, 0.1),
              fontSize: '0.8rem',
              fontFamily: 'monospace',
              animation: 'matrix 20s linear infinite',
              animationDelay: '2s',
            },
            '&::before': {
              content: '"110010110010"',
              position: 'absolute',
              top: 0,
              right: '15%',
              color: alpha(theme.palette.secondary.main, 0.1),
              fontSize: '0.8rem',
              fontFamily: 'monospace',
              animation: 'matrix 25s linear infinite',
              animationDelay: '5s',
            },
          }}
        />

        <Container component={MotionViewport} maxWidth="lg">
          {/* Terminal Header */}
          <m.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
              },
            }}
            viewport={{ once: true, margin: '-200px' }}
          >
            <Paper
              sx={{
                p: 2,
                mb: 4,
                bgcolor: alpha(theme.palette.grey[900], 0.8),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                borderRadius: 2,
                fontFamily: 'monospace',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ff5f57' }} />
                <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ffbd2e' }} />
                <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#28ca42' }} />
                <Typography variant="caption" sx={{ ml: 2, color: 'grey.400' }}>
                  nhivo@developer:~$ contact
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: theme.palette.primary.main }}>
                {typewriterText}
                <Box
                  component="span"
                  sx={{
                    animation: 'blink 1s infinite',
                    color: theme.palette.primary.main,
                  }}
                >
                  |
                </Box>
              </Typography>
            </Paper>
          </m.div>

          {/* Header Section */}
          <Stack spacing={3} sx={{ textAlign: 'center', mb: 6 }}>
            <m.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.8,
                  delay: 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                },
              }}
              viewport={{ once: true, margin: '-150px' }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '2.5rem', md: '4rem' },
                  fontFamily: 'monospace',
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${theme.palette.info.main})`,
                  backgroundSize: '200% 200%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  animation: 'float 3s ease-in-out infinite',
                  mb: 2,
                }}
              >
                &lt;/{t('portfolio.contact.title')}&gt;
              </Typography>
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.25, 0.46, 0.45, 0.94],
                },
              }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: theme.palette.grey[300],
                  fontFamily: 'monospace',
                  fontSize: '1.1rem',
                }}
              >
                {/* Ready to build something amazing together? */}
              </Typography>
            </m.div>
          </Stack>

          {/* Main Content */}
          <Grid container spacing={6}>
            {/* Left Column - Developer Profile */}
            <Grid xs={12} md={5}>
              <Stack spacing={4}>
                {/* Profile Card */}
                <m.div
                  initial={{ opacity: 0, x: -60, scale: 0.9 }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    transition: {
                      duration: 0.8,
                      delay: 0.2,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <Card
                    sx={{
                      p: 4,
                      bgcolor: alpha(theme.palette.grey[900], 0.8),
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                      borderRadius: 3,
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 4,
                        background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      },
                    }}
                  >
                    <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 3 }}>
                      <Avatar
                        src="/assets/images/avatar/avatar.jpg"
                        sx={{
                          width: 80,
                          height: 80,
                          border: `3px solid ${theme.palette.primary.main}`,
                          boxShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.5)}`,
                        }}
                      />
                      <Box>
                        <Typography variant="h5" sx={{ color: 'white', fontWeight: 700, mb: 0.5 }}>
                          Võ Trúc Nhi
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: theme.palette.primary.main, mb: 1 }}
                        >
                          NodeJS Engineer • Full-Stack Developer
                        </Typography>
                        <Stack direction="row" spacing={1}>
                          <Chip
                            size="small"
                            icon={
                              <Box
                                sx={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  bgcolor: '#4ade80',
                                }}
                              />
                            }
                            label="Available"
                            sx={{
                              bgcolor: alpha('#4ade80', 0.2),
                              color: '#4ade80',
                              fontSize: '0.75rem',
                            }}
                          />
                        </Stack>
                      </Box>
                    </Stack>

                    {/* System Info */}
                    <Paper
                      sx={{
                        p: 2,
                        bgcolor: alpha(theme.palette.grey[800], 0.5),
                        fontFamily: 'monospace',
                        fontSize: '0.8rem',
                        mb: 3,
                      }}
                    >
                      <pre style={{ margin: 0, color: theme.palette.grey[300] }}>
                        {CODE_SNIPPET}
                      </pre>
                    </Paper>

                    {/* API Status */}
                    <Stack spacing={2}>
                      <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                        System Status
                      </Typography>
                      {API_STATUS.map((api) => (
                        <Stack
                          key={api.service}
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                        >
                          <Typography variant="body2" sx={{ color: 'grey.300' }}>
                            {api.service}
                          </Typography>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                bgcolor: api.status === 'operational' ? '#4ade80' : '#f59e0b',
                                animation: 'pulse 2s infinite',
                              }}
                            />
                            <Typography variant="caption" sx={{ color: 'grey.400' }}>
                              {api.uptime}
                            </Typography>
                          </Stack>
                        </Stack>
                      ))}
                    </Stack>
                  </Card>
                </m.div>

                {/* Tech Stack */}
                <m.div
                  initial={{ opacity: 0, x: -60, scale: 0.9 }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    transition: {
                      duration: 0.8,
                      delay: 0.3,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <Card
                    sx={{
                      p: 3,
                      bgcolor: alpha(theme.palette.grey[900], 0.8),
                      border: `1px solid ${alpha(theme.palette.secondary.main, 0.3)}`,
                      borderRadius: 3,
                    }}
                  >
                    <Typography variant="h6" sx={{ color: 'white', fontWeight: 600, mb: 3 }}>
                      <Iconify icon="vscode-icons:file-type-config" sx={{ mr: 1 }} />
                      Tech Stack
                    </Typography>
                    <Stack spacing={2}>
                      {TECH_STACK.map((tech) => (
                        <Box key={tech.name}>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{ mb: 1 }}
                          >
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Iconify icon={tech.icon} width={20} />
                              <Typography variant="body2" sx={{ color: 'white' }}>
                                {tech.name}
                              </Typography>
                            </Stack>
                            <Typography variant="caption" sx={{ color: tech.color }}>
                              {tech.level}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={tech.level}
                            sx={{
                              height: 6,
                              borderRadius: 3,
                              bgcolor: alpha(theme.palette.grey[700], 0.3),
                              '& .MuiLinearProgress-bar': {
                                bgcolor: tech.color,
                                borderRadius: 3,
                              },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  </Card>
                </m.div>

                {/* Contact Info */}
                <m.div
                  initial={{ opacity: 0, x: -60, scale: 0.9 }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    transition: {
                      duration: 0.8,
                      delay: 0.4,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <Stack spacing={2}>
                    {CONTACT_INFO.map((contact, index) => (
                      <Paper
                        key={contact.label}
                        component={contact.href ? 'a' : 'div'}
                        href={contact.href || undefined}
                        sx={{
                          p: 2.5,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          bgcolor: alpha(theme.palette.grey[900], 0.6),
                          border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                          borderRadius: 2,
                          cursor: contact.href ? 'pointer' : 'default',
                          textDecoration: 'none',
                          color: 'inherit',
                          transition: 'all 0.3s ease',
                          '&:hover': contact.href && {
                            transform: 'translateX(8px)',
                            borderColor: theme.palette.info.main,
                            bgcolor: alpha(theme.palette.info.main, 0.1),
                            boxShadow: `0 0 20px ${alpha(theme.palette.info.main, 0.3)}`,
                          },
                        }}
                      >
                        <Iconify
                          icon={contact.icon}
                          sx={{ color: theme.palette.info.main, width: 24, height: 24 }}
                        />
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="body2" sx={{ color: 'grey.400', mb: 0.5 }}>
                            {contact.label}
                          </Typography>
                          <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 600 }}>
                            {contact.value}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: contact.status === 'active' ? '#4ade80' : '#f59e0b',
                            ml: 'auto',
                            animation: 'pulse 2s infinite',
                          }}
                        />
                      </Paper>
                    ))}
                  </Stack>
                </m.div>

                {/* Social Links */}
                <m.div
                  initial={{ opacity: 0, x: -60, scale: 0.9 }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    transition: {
                      duration: 0.8,
                      delay: 0.5,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <Stack spacing={2}>
                    <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                      Social Network
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      {SOCIAL_PLATFORMS.map((social, index) => (
                        <m.div
                          key={social.name}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                            transition: {
                              duration: 0.5,
                              delay: index * 0.05,
                              ease: [0.34, 1.56, 0.64, 1],
                            },
                          }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <IconButton
                            component="a"
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              width: 48,
                              height: 48,
                              bgcolor: alpha(social.color, 0.1),
                              border: `2px solid ${alpha(social.color, 0.3)}`,
                              color: social.color,
                              borderRadius: 2,
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                bgcolor: social.color,
                                color: 'white',
                                transform: 'translateY(-4px)',
                                boxShadow: `0 8px 24px ${alpha(social.color, 0.4)}`,
                              },
                            }}
                            title={social.command}
                          >
                            <Iconify icon={social.icon} width={24} />
                          </IconButton>
                        </m.div>
                      ))}
                    </Stack>
                  </Stack>
                </m.div>
              </Stack>
            </Grid>

            {/* Right Column - Contact Terminal */}
            <Grid xs={12} md={7}>
              <m.div
                initial={{ opacity: 0, x: 60, scale: 0.9 }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  transition: {
                    duration: 0.8,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  },
                }}
                viewport={{ once: true, margin: '-100px' }}
              >
                <Card
                  sx={{
                    bgcolor: alpha(theme.palette.grey[900], 0.9),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                    borderRadius: 3,
                    overflow: 'hidden',
                    height: 'fit-content',
                  }}
                >
                  {/* Terminal Header */}
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: alpha(theme.palette.grey[800], 0.8),
                      borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box
                          sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ff5f57' }}
                        />
                        <Box
                          sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ffbd2e' }}
                        />
                        <Box
                          sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#28ca42' }}
                        />
                        <Typography
                          variant="body2"
                          sx={{ ml: 2, color: 'grey.400', fontFamily: 'monospace' }}
                        >
                          contact-form.js
                        </Typography>
                      </Stack>
                      <Typography
                        variant="caption"
                        sx={{ color: 'grey.500', fontFamily: 'monospace' }}
                      >
                        {currentTime.toLocaleTimeString()}
                      </Typography>
                    </Stack>
                  </Box>

                  <Box sx={{ p: 4 }}>
                    {!submitted ? (
                      <Stack spacing={4}>
                        <Stack spacing={1}>
                          <Typography
                            variant="h4"
                            sx={{ color: 'white', fontWeight: 700, fontFamily: 'monospace' }}
                          >
                            function sendMessage() {'{'}
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'grey.400', ml: 2 }}>
                            {/* Initialize contact request */}
                          </Typography>
                        </Stack>

                        <Box component="form" onSubmit={handleSubmit}>
                          <Stack spacing={3}>
                            <Box>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: theme.palette.primary.main,
                                  mb: 1,
                                  fontFamily: 'monospace',
                                }}
                              >
                                const name = &quot;
                              </Typography>
                              <TextField
                                fullWidth
                                value={formData.name}
                                onChange={handleInputChange('name')}
                                required
                                placeholder={t('portfolio.contact.form.name_placeholder') || ''}
                                variant="outlined"
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    bgcolor: alpha(theme.palette.grey[800], 0.5),
                                    borderRadius: 1,
                                    fontFamily: 'monospace',
                                    color: 'white',
                                    '& fieldset': {
                                      borderColor: alpha(theme.palette.primary.main, 0.3),
                                    },
                                    '&:hover fieldset': {
                                      borderColor: theme.palette.primary.main,
                                    },
                                    '&.Mui-focused fieldset': {
                                      borderColor: theme.palette.primary.main,
                                      boxShadow: `0 0 10px ${alpha(
                                        theme.palette.primary.main,
                                        0.3
                                      )}`,
                                    },
                                  },
                                  '& .MuiInputBase-input::placeholder': {
                                    color: alpha(theme.palette.grey[400], 0.7),
                                    opacity: 1,
                                  },
                                }}
                              />
                              <Typography
                                variant="body2"
                                sx={{
                                  color: theme.palette.primary.main,
                                  mt: 0.5,
                                  fontFamily: 'monospace',
                                }}
                              >
                                &quot;;
                              </Typography>
                            </Box>

                            <Box>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: theme.palette.secondary.main,
                                  mb: 1,
                                  fontFamily: 'monospace',
                                }}
                              >
                                const email = &quot;
                              </Typography>
                              <TextField
                                fullWidth
                                type="email"
                                value={formData.email}
                                onChange={handleInputChange('email')}
                                required
                                placeholder={t('portfolio.contact.form.email_placeholder') || ''}
                                variant="outlined"
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    bgcolor: alpha(theme.palette.grey[800], 0.5),
                                    borderRadius: 1,
                                    fontFamily: 'monospace',
                                    color: 'white',
                                    '& fieldset': {
                                      borderColor: alpha(theme.palette.secondary.main, 0.3),
                                    },
                                    '&:hover fieldset': {
                                      borderColor: theme.palette.secondary.main,
                                    },
                                    '&.Mui-focused fieldset': {
                                      borderColor: theme.palette.secondary.main,
                                      boxShadow: `0 0 10px ${alpha(
                                        theme.palette.secondary.main,
                                        0.3
                                      )}`,
                                    },
                                  },
                                  '& .MuiInputBase-input::placeholder': {
                                    color: alpha(theme.palette.grey[400], 0.7),
                                    opacity: 1,
                                  },
                                }}
                              />
                              <Typography
                                variant="body2"
                                sx={{
                                  color: theme.palette.secondary.main,
                                  mt: 0.5,
                                  fontFamily: 'monospace',
                                }}
                              >
                                &quot;;
                              </Typography>
                            </Box>

                            <Box>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: theme.palette.info.main,
                                  mb: 1,
                                  fontFamily: 'monospace',
                                }}
                              >
                                const message = `
                              </Typography>
                              <TextField
                                fullWidth
                                multiline
                                rows={4}
                                value={formData.message}
                                onChange={handleInputChange('message')}
                                required
                                placeholder={t('portfolio.contact.form.message_placeholder') || ''}
                                variant="outlined"
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    bgcolor: alpha(theme.palette.grey[800], 0.5),
                                    borderRadius: 1,
                                    fontFamily: 'monospace',
                                    color: 'white',
                                    '& fieldset': {
                                      borderColor: alpha(theme.palette.info.main, 0.3),
                                    },
                                    '&:hover fieldset': {
                                      borderColor: theme.palette.info.main,
                                    },
                                    '&.Mui-focused fieldset': {
                                      borderColor: theme.palette.info.main,
                                      boxShadow: `0 0 10px ${alpha(theme.palette.info.main, 0.3)}`,
                                    },
                                  },
                                  '& .MuiInputBase-input::placeholder': {
                                    color: alpha(theme.palette.grey[400], 0.7),
                                    opacity: 1,
                                  },
                                }}
                              />
                              <Typography
                                variant="body2"
                                sx={{
                                  color: theme.palette.info.main,
                                  mt: 0.5,
                                  fontFamily: 'monospace',
                                }}
                              >
                                `;
                              </Typography>
                            </Box>

                            <Box sx={{ mt: 3 }}>
                              <Typography
                                variant="body2"
                                sx={{ color: 'grey.400', mb: 2, fontFamily: 'monospace' }}
                              >
                                {/* Execute contact function */}
                              </Typography>
                              <Button
                                type="submit"
                                variant="contained"
                                disabled={isSubmitting}
                                startIcon={
                                  <Iconify
                                    icon={
                                      isSubmitting
                                        ? 'eos-icons:loading'
                                        : 'material-symbols:play-arrow'
                                    }
                                  />
                                }
                                sx={{
                                  py: 1.5,
                                  px: 4,
                                  fontFamily: 'monospace',
                                  fontSize: '1rem',
                                  fontWeight: 600,
                                  bgcolor: theme.palette.primary.main,
                                  borderRadius: 1,
                                  transition: 'all 0.3s ease',
                                  '&:hover': {
                                    bgcolor: theme.palette.primary.dark,
                                    transform: 'translateY(-2px)',
                                    boxShadow: `0 8px 24px ${alpha(
                                      theme.palette.primary.main,
                                      0.4
                                    )}`,
                                  },
                                  '&:disabled': {
                                    bgcolor: alpha(theme.palette.grey[500], 0.3),
                                    transform: 'none',
                                    boxShadow: 'none',
                                  },
                                }}
                              >
                                {isSubmitting ? 'await response...' : 'return sendMessage();'}
                              </Button>
                              <Typography
                                variant="body2"
                                sx={{ color: 'white', mt: 2, fontFamily: 'monospace' }}
                              >
                                {'}'}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      </Stack>
                    ) : (
                      <Stack spacing={3} sx={{ textAlign: 'center', py: 4 }}>
                        <Box
                          sx={{
                            fontFamily: 'monospace',
                            fontSize: '3rem',
                            animation: 'slideUp 0.6s ease-out',
                          }}
                        >
                          ✓
                        </Box>
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 600, color: '#4ade80', fontFamily: 'monospace' }}
                        >
                          Success: Message sent!
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ color: 'grey.300', fontFamily: 'monospace' }}
                        >
                          {/* Response: 200 OK */}
                          <br />
                          {/* Your message has been delivered successfully. */}
                          <br />
                          {/* Expected response time: < 24 hours */}
                        </Typography>
                      </Stack>
                    )}
                  </Box>
                </Card>
              </m.div>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
