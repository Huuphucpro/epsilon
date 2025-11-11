'use client';

import { useState, useEffect } from 'react';
import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
// components
import { MotionViewport } from 'src/components/animate';
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

export default function PortfolioHero() {
  const theme = useTheme();
  const { t } = useLocales();
  
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Dynamic content from translations
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const TYPING_TEXTS = [
    t('portfolio.hero.title'),
    'NodeJS Engineer',
    'Full-Stack Developer',
    'System Architect',
  ];

  const TECH_STACK = [
    { name: 'Node.js', icon: 'logos:nodejs-icon', color: '#68a063' },
    { name: 'React', icon: 'logos:react', color: '#61dafb' },
    { name: 'TypeScript', icon: 'logos:typescript-icon', color: '#3178c6' },
    { name: 'MongoDB', icon: 'logos:mongodb-icon', color: '#47a248' },
    { name: 'AWS', icon: 'logos:aws', color: '#ff9900' },
    { name: 'Docker', icon: 'logos:docker-icon', color: '#2496ed' },
  ];

  const STATS = [
    { number: '3+', label: t('portfolio.about.experience_years'), icon: 'material-symbols:trending-up' },
    { number: '10+', label: t('portfolio.about.projects_completed'), icon: 'material-symbols:check-circle' },
    { number: '3', label: 'Companies Worked', icon: 'material-symbols:business-center' },
    { number: '100%', label: 'Success Rate', icon: 'material-symbols:verified' },
  ];

  // Typing animation
  useEffect(() => {
    const currentFullText = TYPING_TEXTS[currentTextIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentFullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % TYPING_TEXTS.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentFullText.substring(0, displayText.length - 1)
            : currentFullText.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentTextIndex, displayText, isDeleting, TYPING_TEXTS]);

  return (
    <>
      <GlobalStyles
        styles={{
          '@keyframes matrix': {
            '0%': { transform: 'translateY(-100%)', opacity: 0 },
            '50%': { opacity: 1 },
            '100%': { transform: 'translateY(100vh)', opacity: 0 },
          },
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-20px)' },
          },
          '@keyframes blink': {
            '0%, 50%': { opacity: 1 },
            '51%, 100%': { opacity: 0 },
          },
          '@keyframes pulse': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0.5 },
          },
          '@keyframes slideInLeft': {
            '0%': { transform: 'translateX(-100%)', opacity: 0 },
            '100%': { transform: 'translateX(0)', opacity: 1 },
          },
          '@keyframes glow': {
            '0%, 100%': { boxShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.3)}` },
            '50%': { boxShadow: `0 0 30px ${alpha(theme.palette.primary.main, 0.6)}` },
          },
        }}
      />
      <Box
        sx={{
          height: '100vh',
          overflow: 'hidden',
          position: 'relative',
          pt: { xs: 10, md: 10 },
          background: `linear-gradient(135deg, 
            ${theme.palette.grey[900]} 0%, 
            ${theme.palette.grey[800]} 50%,
            ${theme.palette.grey[900]} 100%)`,
          color: theme.palette.common.white,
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
        {/* Matrix Effects */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
            '&::before, &::after': {
              content: '"010110100101010110100101"',
              position: 'absolute',
              top: 0,
              color: alpha(theme.palette.primary.main, 0.1),
              fontSize: '0.8rem',
              fontFamily: 'monospace',
              animation: 'matrix 20s linear infinite',
            },
            '&::before': {
              left: '10%',
              animationDelay: '0s',
            },
            '&::after': {
              right: '15%',
              animationDelay: '10s',
            },
          }}
        />

        {/* Floating particles */}
        <Box
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            pointerEvents: 'none',
            '& .particle': {
              position: 'absolute',
              background: alpha(theme.palette.primary.main, 0.1),
              borderRadius: '50%',
              animation: 'float 15s ease-in-out infinite',
            },
          }}
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <Box
              key={i}
              className="particle"
              sx={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                animationDelay: `${Math.random() * 15}s`,
                animationDuration: `${Math.random() * 10 + 10}s`,
              }}
            />
          ))}
        </Box>

        <Container component={MotionViewport} sx={{ height: 1, position: 'relative', zIndex: 10 }}>
          <Grid
            container
            spacing={{ xs: 2, md: 3 }}
            alignItems="center"
            justifyContent="space-between"
            sx={{ height: 1 }}
          >
            {/* Mobile: Avatar Section First */}
            <Grid xs={12} sx={{ display: { xs: 'block', md: 'none' }, order: { xs: 1 } }}>
              <Stack spacing={3} alignItems="center" sx={{ py: 2 }}>
                {/* Mobile Avatar */}
                <m.div
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.6,
                      delay: 0.1,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-50px' }}
                >
                  <Stack alignItems="center" spacing={2}>
                    <Avatar
                      src="/assets/images/avatar/avatar.jpg"
                      sx={{
                        width: { xs: 100, sm: 120 },
                        height: { xs: 100, sm: 120 },
                        border: `3px solid ${theme.palette.primary.main}`,
                        boxShadow: `0 0 25px ${alpha(theme.palette.primary.main, 0.5)}`,
                        animation: 'glow 3s ease-in-out infinite',
                      }}
                    />
                    <Chip
                      icon={
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            bgcolor: '#4ade80',
                            animation: 'pulse 2s infinite',
                          }}
                        />
                      }
                      label={t('portfolio.hero.cta_contact')}
                      sx={{
                        bgcolor: alpha('#4ade80', 0.2),
                        color: '#4ade80',
                        fontFamily: 'monospace',
                        fontSize: '0.7rem',
                        height: 24,
                      }}
                    />
                  </Stack>
                </m.div>
              </Stack>
            </Grid>

            {/* Main Content */}
            <Grid xs={12} md={7} sx={{ order: { xs: 2, md: 1 } }}>
              <Stack spacing={{ xs: 3, md: 5 }} sx={{ px: { xs: 1, md: 0 } }}>
                {/* Greeting */}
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
                  <Box
                    sx={{
                      p: { xs: 1.5, md: 2 },
                      mb: { xs: 2, md: 3 },
                      borderRadius: { xs: 1.5, md: 2 },
                      bgcolor: alpha(theme.palette.grey[900], 0.8),
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                      backdropFilter: 'blur(20px)',
                      display: 'inline-block',
                      boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.1)}`,
                    }}
                  >
                    <Typography
                      variant="overline"
                      sx={{
                        color: theme.palette.primary.main,
                        fontFamily: 'monospace',
                        fontSize: { xs: '0.7rem', md: '0.9rem' },
                        fontWeight: 600,
                      }}
                    >
                      <Iconify icon="material-symbols:terminal" sx={{ mr: 1, fontSize: 'inherit' }} />
                      whoami
                    </Typography>
                  </Box>

                  <Typography
                    variant="h1"
                    sx={{
                      color: 'white',
                      fontSize: { xs: '2rem', sm: '2.8rem', md: '5rem' },
                      fontWeight: 800,
                      lineHeight: 1.1,
                      fontFamily: 'monospace',
                      background: `linear-gradient(45deg, 
                        ${theme.palette.primary.main}, 
                        ${theme.palette.secondary.main}, 
                        ${theme.palette.info.main}
                      )`,
                      backgroundSize: '300% 300%',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      animation: 'float 4s ease-in-out infinite',
                      textShadow: '0 0 30px rgba(0,0,0,0.5)',
                      letterSpacing: { xs: '1px', md: '2px' },
                      textAlign: { xs: 'center', md: 'left' },
                    }}
                  >
                    Võ Trúc Nhi
                  </Typography>
                </m.div>

                {/* Enhanced Typing Animation */}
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
                  <Paper
                    sx={{
                      p: { xs: 2, md: 4 },
                      background: `
                        linear-gradient(135deg, 
                          ${alpha(theme.palette.grey[900], 0.95)}, 
                          ${alpha(theme.palette.grey[800], 0.85)}
                        )
                      `,
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                      borderRadius: { xs: 2, md: 3 },
                      backdropFilter: 'blur(30px)',
                      boxShadow: `
                        0 25px 50px ${alpha(theme.palette.common.black, 0.4)},
                        0 0 0 1px ${alpha(theme.palette.primary.main, 0.1)},
                        inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                      `,
                      overflow: 'hidden',
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `
                          radial-gradient(circle at 30% 30%, ${alpha(
                            theme.palette.primary.main,
                            0.1
                          )} 0%, transparent 50%)
                        `,
                        pointerEvents: 'none',
                      },
                    }}
                  >
                    {/* Enhanced Terminal Header */}
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      sx={{
                        mb: { xs: 2, md: 3 },
                        p: { xs: 1.5, md: 2 },
                        mx: { xs: -1, md: -2 },
                        mt: { xs: -1, md: -2 },
                        background: `linear-gradient(90deg, 
                          ${alpha(theme.palette.grey[800], 0.8)}, 
                          ${alpha(theme.palette.grey[700], 0.6)}
                        )`,
                        borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                      }}
                    >
                      <Box
                        sx={{
                          width: { xs: 10, md: 12 },
                          height: { xs: 10, md: 12 },
                          borderRadius: '50%',
                          bgcolor: '#ff5f57',
                          boxShadow: '0 0 10px #ff5f57',
                          animation: 'pulse 2s infinite',
                        }}
                      />
                      <Box
                        sx={{
                          width: { xs: 10, md: 12 },
                          height: { xs: 10, md: 12 },
                          borderRadius: '50%',
                          bgcolor: '#ffbd2e',
                          boxShadow: '0 0 10px #ffbd2e',
                          animation: 'pulse 2s infinite',
                          animationDelay: '0.5s',
                        }}
                      />
                      <Box
                        sx={{
                          width: { xs: 10, md: 12 },
                          height: { xs: 10, md: 12 },
                          borderRadius: '50%',
                          bgcolor: '#28ca42',
                          boxShadow: '0 0 10px #28ca42',
                          animation: 'pulse 2s infinite',
                          animationDelay: '1s',
                        }}
                      />
                      <Typography
                        variant="caption"
                        sx={{
                          ml: 2,
                          color: theme.palette.primary.main,
                          fontWeight: 600,
                          fontSize: { xs: '0.65rem', md: '0.75rem' },
                          textShadow: `0 0 5px ${alpha(theme.palette.primary.main, 0.5)}`,
                        }}
                      >
                        role.js
                      </Typography>
                    </Stack>

                    <Stack 
                      direction={{ xs: 'column', sm: 'row' }} 
                      alignItems={{ xs: 'center', sm: 'center' }} 
                      spacing={1}
                      sx={{ textAlign: { xs: 'center', sm: 'left' } }}
                    >
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          color: theme.palette.secondary.main,
                          fontFamily: 'monospace',
                          fontSize: { xs: '0.9rem', md: '1.25rem' },
                        }}
                      >
                        <Box component="span" sx={{ color: theme.palette.info.main, fontWeight: 600 }}>
                          const
                        </Box>{' '}
                        <Box component="span" sx={{ color: theme.palette.warning.main, fontWeight: 700 }}>
                          role
                        </Box>{' '}
                        = 
                      </Typography>
                      <Typography
                        variant="h4"
                        sx={{
                          color: theme.palette.success.main,
                          fontWeight: 700,
                          fontSize: { xs: '1.1rem', sm: '1.4rem', md: '2rem' },
                          fontFamily: 'monospace',
                          textShadow: `0 0 10px ${alpha(theme.palette.success.main, 0.3)}`,
                        }}
                      >
                        &quot;{displayText}&quot;
                      </Typography>
                      <Box
                        sx={{
                          width: { xs: 2, md: 3 },
                          height: { xs: 24, md: 32 },
                          bgcolor: theme.palette.primary.main,
                          animation: 'blink 1s infinite',
                          boxShadow: `0 0 10px ${alpha(theme.palette.primary.main, 0.5)}`,
                        }}
                      />
                    </Stack>
                  </Paper>
                </m.div>

                {/* Enhanced Description */}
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
                  <Box
                    sx={{
                      p: { xs: 2.5, md: 4 },
                      borderRadius: { xs: 2, md: 3 },
                      background: `linear-gradient(135deg, 
                        ${alpha(theme.palette.grey[900], 0.8)}, 
                        ${alpha(theme.palette.grey[800], 0.6)}
                      )`,
                      border: `1px solid ${alpha(theme.palette.secondary.main, 0.2)}`,
                      backdropFilter: 'blur(20px)',
                      boxShadow: `
                        0 20px 40px ${alpha(theme.palette.common.black, 0.3)},
                        inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                      `,
                    }}
                  >
                    <Typography
                      variant="h5"
                      sx={{
                        color: 'grey.200',
                        fontWeight: 400,
                        lineHeight: 1.8,
                        fontFamily: 'monospace',
                        fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.4rem' },
                        textAlign: { xs: 'center', md: 'left' },
                      }}
                    >
                      {t('portfolio.hero.description')}
                    </Typography>
                  </Box>
                </m.div>

                {/* Enhanced Tech Stack */}
                <m.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.8,
                      delay: 0.6,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-50px' }}
                >
                  <Stack spacing={3} alignItems={{ xs: 'center', md: 'flex-start' }}>
                    <Typography
                      variant="h6"
                      sx={{ 
                        color: 'white', 
                        fontWeight: 700, 
                        fontFamily: 'monospace',
                        fontSize: { xs: '1rem', md: '1.25rem' },
                        textShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.5)}`,
                        textAlign: { xs: 'center', md: 'left' },
                      }}
                    >
                      <Iconify 
                        icon="vscode-icons:file-type-config" 
                        sx={{ 
                          mr: 1,
                          fontSize: { xs: '1rem', md: '1.25rem' },
                          filter: `drop-shadow(0 0 10px ${alpha(theme.palette.primary.main, 0.5)})`,
                        }} 
                      />
                      {t('portfolio.hero.tech_stack')}
                    </Typography>
                    <Stack 
                      direction="row" 
                      flexWrap="wrap" 
                      spacing={{ xs: 1, md: 2 }}
                      justifyContent={{ xs: 'center', md: 'flex-start' }}
                      sx={{ width: '100%' }}
                    >
                      {TECH_STACK.map((tech, index) => (
                        <m.div
                          key={tech.name}
                          initial={{ opacity: 0, scale: 0.8, y: 20 }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            transition: {
                              duration: 0.6,
                              delay: index * 0.1,
                              ease: [0.34, 1.56, 0.64, 1],
                            },
                          }}
                          viewport={{ once: true }}
                          whileHover={{
                            scale: 1.1,
                            y: -8,
                            transition: { duration: 0.2 },
                          }}
                        >
                          <Box
                            sx={{
                              p: { xs: 1.5, md: 2 },
                              borderRadius: { xs: 1.5, md: 2 },
                              background: `linear-gradient(135deg, 
                                ${alpha(tech.color, 0.15)}, 
                                ${alpha(tech.color, 0.05)}
                              )`,
                              border: `2px solid ${alpha(tech.color, 0.3)}`,
                              backdropFilter: 'blur(10px)',
                              display: 'flex',
                              alignItems: 'center',
                              spacing: 1.5,
                              minWidth: { xs: 100, md: 120 },
                              boxShadow: `0 8px 32px ${alpha(tech.color, 0.2)}`,
                              '&:hover': {
                                borderColor: tech.color,
                                boxShadow: `
                                  0 12px 40px ${alpha(tech.color, 0.4)},
                                  0 0 0 1px ${alpha(tech.color, 0.3)}
                                `,
                                background: `linear-gradient(135deg, 
                                  ${alpha(tech.color, 0.25)}, 
                                  ${alpha(tech.color, 0.1)}
                                )`,
                                '& .tech-icon': {
                                  transform: 'scale(1.2) rotate(5deg)',
                                  filter: 'brightness(1.3) contrast(1.2)',
                                },
                              },
                              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                            }}
                          >
                            <Iconify 
                              className="tech-icon"
                              icon={tech.icon} 
                              sx={{
                                width: { xs: 20, md: 28 },
                                height: { xs: 20, md: 28 },
                                mr: { xs: 1, md: 1.5 },
                                filter: 'brightness(1.1) contrast(1.1)',
                                transition: 'all 0.3s ease',
                              }}
                            />
                            <Typography
                              sx={{
                                color: tech.color,
                                fontFamily: 'monospace',
                                fontWeight: 700,
                                fontSize: { xs: '0.7rem', md: '0.9rem' },
                                textShadow: `0 0 8px ${alpha(tech.color, 0.3)}`,
                              }}
                            >
                              {tech.name}
                            </Typography>
                          </Box>
                        </m.div>
                      ))}
                    </Stack>
                  </Stack>
                </m.div>

                {/* Enhanced CTA Buttons */}
                <m.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.8,
                      delay: 0.8,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-50px' }}
                >
                  <Stack 
                    direction={{ xs: 'column', sm: 'row' }} 
                    spacing={3} 
                    sx={{ 
                      pt: 3,
                      alignItems: { xs: 'center', sm: 'flex-start' },
                      width: '100%',
                    }}
                  >
                    <Button
                      variant="contained"
                      size="large"
                      href="#projects"
                      startIcon={<Iconify icon="material-symbols:code" />}
                      sx={{
                        bgcolor: theme.palette.primary.main,
                        color: 'white',
                        fontFamily: 'monospace',
                        fontWeight: 700,
                        px: { xs: 3, md: 4 },
                        py: { xs: 1.5, md: 2 },
                        fontSize: { xs: '0.9rem', md: '1rem' },
                        borderRadius: 2,
                        border: `2px solid ${theme.palette.primary.main}`,
                        boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.3)}`,
                        position: 'relative',
                        overflow: 'hidden',
                        width: { xs: '100%', sm: 'auto' },
                        maxWidth: { xs: 300, sm: 'none' },
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: '-100%',
                          width: '100%',
                          height: '100%',
                          background: `linear-gradient(90deg, transparent, ${alpha('#ffffff', 0.2)}, transparent)`,
                          transition: 'left 0.5s',
                        },
                        '&:hover': {
                          bgcolor: theme.palette.primary.dark,
                          transform: 'translateY(-4px) scale(1.05)',
                          boxShadow: `0 16px 40px ${alpha(theme.palette.primary.main, 0.5)}`,
                          borderColor: alpha(theme.palette.primary.light, 0.8),
                          '&::before': {
                            left: '100%',
                          },
                        },
                        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      }}
                    >
                      {t('portfolio.hero.cta_projects')}
                    </Button>
                    <Button
                      variant="outlined"
                      size="large"
                      href="#contact"
                      startIcon={<Iconify icon="material-symbols:chat" />}
                      sx={{
                        borderColor: alpha(theme.palette.secondary.main, 0.5),
                        color: theme.palette.secondary.main,
                        fontFamily: 'monospace',
                        fontWeight: 700,
                        px: { xs: 3, md: 4 },
                        py: { xs: 1.5, md: 2 },
                        fontSize: { xs: '0.9rem', md: '1rem' },
                        borderRadius: 2,
                        border: `2px solid ${alpha(theme.palette.secondary.main, 0.5)}`,
                        backgroundColor: alpha(theme.palette.secondary.main, 0.05),
                        backdropFilter: 'blur(10px)',
                        boxShadow: `0 8px 32px ${alpha(theme.palette.secondary.main, 0.2)}`,
                        width: { xs: '100%', sm: 'auto' },
                        maxWidth: { xs: 300, sm: 'none' },
                        '&:hover': {
                          borderColor: theme.palette.secondary.main,
                          bgcolor: alpha(theme.palette.secondary.main, 0.15),
                          color: theme.palette.secondary.light,
                          transform: 'translateY(-4px) scale(1.05)',
                          boxShadow: `0 16px 40px ${alpha(theme.palette.secondary.main, 0.4)}`,
                        },
                        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      }}
                    >
                      {t('portfolio.hero.cta_contact')}
                    </Button>
                  </Stack>
                </m.div>
              </Stack>
            </Grid>

            {/* Desktop: Right Column - Terminal & Stats */}
            <Grid xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' }, order: { xs: 3, md: 2 } }}>
              <Stack spacing={4}>
                {/* Developer Avatar */}
                <m.div
                  initial={{ opacity: 0, x: 60, scale: 0.9 }}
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
                  viewport={{ once: true, margin: '-150px' }}
                >
                  <Stack alignItems="center" spacing={3}>
                    <Avatar
                      src="/assets/images/avatar/avatar.jpg"
                      sx={{
                        width: 150,
                        height: 150,
                        border: `4px solid ${theme.palette.primary.main}`,
                        boxShadow: `0 0 30px ${alpha(theme.palette.primary.main, 0.5)}`,
                        animation: 'glow 3s ease-in-out infinite',
                      }}
                    />
                    <Stack spacing={1} alignItems="center">
                      <Chip
                        icon={
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              bgcolor: '#4ade80',
                              animation: 'pulse 2s infinite',
                            }}
                          />
                        }
                        label={t('portfolio.hero.cta_contact')}
                        sx={{
                          bgcolor: alpha('#4ade80', 0.2),
                          color: '#4ade80',
                          fontFamily: 'monospace',
                          fontSize: '0.8rem',
                        }}
                      />
                    </Stack>
                  </Stack>
                </m.div>

                {/* Enhanced Terminal */}
                <m.div
                  initial={{ opacity: 0, x: 60, scale: 0.9 }}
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
                  <Paper
                    sx={{
                      p: 4,
                      background: `
                        linear-gradient(135deg, 
                          ${alpha(theme.palette.grey[900], 0.95)}, 
                          ${alpha(theme.palette.grey[800], 0.85)}
                        )
                      `,
                      border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                      borderRadius: 3,
                      fontFamily: 'monospace',
                      backdropFilter: 'blur(30px)',
                      overflow: 'hidden',
                      boxShadow: `
                        0 25px 50px ${alpha(theme.palette.common.black, 0.4)},
                        0 0 0 1px ${alpha(theme.palette.info.main, 0.1)},
                        inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                      `,
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `
                          radial-gradient(circle at 30% 30%, ${alpha(
                            theme.palette.info.main,
                            0.1
                          )} 0%, transparent 50%)
                        `,
                        pointerEvents: 'none',
                      },
                      '&:hover': {
                        borderColor: theme.palette.info.main,
                        boxShadow: `
                          0 30px 60px ${alpha(theme.palette.info.main, 0.2)},
                          0 0 0 1px ${alpha(theme.palette.info.main, 0.3)},
                          inset 0 1px 0 ${alpha(theme.palette.common.white, 0.2)}
                        `,
                      },
                      transition: 'all 0.4s ease',
                    }}
                  >
                    <Stack spacing={2}>
                      {/* Enhanced Terminal Header */}
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{
                          mb: 2,
                          p: 2,
                          mx: -2,
                          mt: -2,
                          background: `linear-gradient(90deg, 
                            ${alpha(theme.palette.grey[800], 0.8)}, 
                            ${alpha(theme.palette.grey[700], 0.6)}
                          )`,
                          borderBottom: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                        }}
                      >
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            bgcolor: '#ff5f57',
                            boxShadow: '0 0 10px #ff5f57',
                            animation: 'pulse 2s infinite',
                          }}
                        />
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            bgcolor: '#ffbd2e',
                            boxShadow: '0 0 10px #ffbd2e',
                            animation: 'pulse 2s infinite',
                            animationDelay: '0.5s',
                          }}
                        />
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            bgcolor: '#28ca42',
                            boxShadow: '0 0 10px #28ca42',
                            animation: 'pulse 2s infinite',
                            animationDelay: '1s',
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            ml: 2,
                            color: theme.palette.info.main,
                            fontWeight: 600,
                            textShadow: `0 0 5px ${alpha(theme.palette.info.main, 0.5)}`,
                          }}
                        >
                          developer@terminal:~$
                        </Typography>
                      </Stack>

                      <Box sx={{ position: 'relative', zIndex: 2 }}>
                        <Typography
                          sx={{
                            color: theme.palette.primary.main,
                            fontSize: '0.9rem',
                            fontFamily: 'monospace',
                            mb: 1,
                            textShadow: `0 0 8px ${alpha(theme.palette.primary.main, 0.3)}`,
                          }}
                        >
                          $ npm run dev --mode=production
                        </Typography>
                        <Typography
                          sx={{
                            color: theme.palette.success.main,
                            fontSize: '0.8rem',
                            fontFamily: 'monospace',
                            mb: 0.5,
                            textShadow: `0 0 5px ${alpha(theme.palette.success.main, 0.3)}`,
                          }}
                        >
                          {`> Building for production...`}
                        </Typography>
                        <Typography
                          sx={{
                            color: theme.palette.info.main,
                            fontSize: '0.8rem',
                            fontFamily: 'monospace',
                            mb: 0.5,
                            textShadow: `0 0 5px ${alpha(theme.palette.info.main, 0.3)}`,
                          }}
                        >
                          {`> Server running on https://localhost:3000`}
                        </Typography>
                        <Typography
                          sx={{
                            color: theme.palette.secondary.main,
                            fontSize: '0.8rem',
                            fontFamily: 'monospace',
                            mb: 1,
                            textShadow: `0 0 5px ${alpha(theme.palette.secondary.main, 0.3)}`,
                          }}
                        >
                          {`> Ready for connections! 🚀`}
                        </Typography>
                        
                        <Box
                          sx={{
                            width: 8,
                            height: 16,
                            bgcolor: theme.palette.primary.main,
                            animation: 'blink 1s infinite',
                            boxShadow: `0 0 10px ${alpha(theme.palette.primary.main, 0.5)}`,
                          }}
                        />
                      </Box>
                    </Stack>
                  </Paper>
                </m.div>

                {/* Stats */}
                <m.div
                  initial={{ opacity: 0, x: 60, scale: 0.9 }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    transition: {
                      duration: 0.8,
                      delay: 0.6,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-50px' }}
                >
                  <Grid container spacing={2}>
                    {STATS.map((stat, index) => (
                      <Grid key={stat.label} xs={6}>
                        <m.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                            transition: {
                              duration: 0.6,
                              delay: index * 0.1,
                              ease: [0.34, 1.56, 0.64, 1],
                            },
                          }}
                          viewport={{ once: true }}
                        >
                          <Paper
                            sx={{
                              p: 2,
                              textAlign: 'center',
                              bgcolor: alpha(theme.palette.grey[800], 0.5),
                              border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                              borderRadius: 2,
                              backdropFilter: 'blur(10px)',
                              '&:hover': {
                                transform: 'translateY(-4px) scale(1.05)',
                                boxShadow: `0 8px 24px ${alpha(theme.palette.info.main, 0.2)}`,
                                borderColor: theme.palette.info.main,
                              },
                              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                            }}
                          >
                            <Iconify
                              icon={stat.icon}
                              width={32}
                              sx={{ color: theme.palette.info.main, mb: 1 }}
                            />
                            <Typography
                              variant="h4"
                              sx={{
                                fontWeight: 700,
                                color: 'white',
                                fontFamily: 'monospace',
                              }}
                            >
                              {stat.number}
                            </Typography>
                            <Typography
                              variant="caption"
                              sx={{
                                color: 'grey.400',
                                fontSize: '0.75rem',
                                fontFamily: 'monospace',
                              }}
                            >
                              {stat.label}
                            </Typography>
                          </Paper>
                        </m.div>
                      </Grid>
                    ))}
                  </Grid>
                </m.div>
              </Stack>
            </Grid>

            {/* Mobile: Terminal & Stats Section */}
            <Grid xs={12} sx={{ display: { xs: 'block', md: 'none' }, order: { xs: 3 } }}>
              <Stack spacing={{ xs: 3, sm: 4 }} sx={{ px: { xs: 1, sm: 0 }, py: 2 }}>
                {/* Mobile Terminal */}
                <m.div
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.7,
                      delay: 0.2,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-50px' }}
                >
                  <Paper
                    sx={{
                      p: { xs: 2.5, sm: 3 },
                      background: `
                        linear-gradient(135deg, 
                          ${alpha(theme.palette.grey[900], 0.95)}, 
                          ${alpha(theme.palette.grey[800], 0.85)}
                        )
                      `,
                      border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                      borderRadius: { xs: 2, sm: 3 },
                      fontFamily: 'monospace',
                      backdropFilter: 'blur(30px)',
                      overflow: 'hidden',
                      boxShadow: `
                        0 20px 40px ${alpha(theme.palette.common.black, 0.4)},
                        0 0 0 1px ${alpha(theme.palette.info.main, 0.1)},
                        inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                      `,
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `
                          radial-gradient(circle at 30% 30%, ${alpha(
                            theme.palette.info.main,
                            0.1
                          )} 0%, transparent 50%)
                        `,
                        pointerEvents: 'none',
                      },
                    }}
                  >
                    <Stack spacing={2}>
                      {/* Mobile Terminal Header */}
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{
                          mb: 2,
                          p: { xs: 1.5, sm: 2 },
                          mx: { xs: -1.5, sm: -2 },
                          mt: { xs: -1.5, sm: -2 },
                          background: `linear-gradient(90deg, 
                            ${alpha(theme.palette.grey[800], 0.8)}, 
                            ${alpha(theme.palette.grey[700], 0.6)}
                          )`,
                          borderBottom: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                        }}
                      >
                        <Box
                          sx={{
                            width: { xs: 8, sm: 10 },
                            height: { xs: 8, sm: 10 },
                            borderRadius: '50%',
                            bgcolor: '#ff5f57',
                            boxShadow: '0 0 8px #ff5f57',
                            animation: 'pulse 2s infinite',
                          }}
                        />
                        <Box
                          sx={{
                            width: { xs: 8, sm: 10 },
                            height: { xs: 8, sm: 10 },
                            borderRadius: '50%',
                            bgcolor: '#ffbd2e',
                            boxShadow: '0 0 8px #ffbd2e',
                            animation: 'pulse 2s infinite',
                            animationDelay: '0.5s',
                          }}
                        />
                        <Box
                          sx={{
                            width: { xs: 8, sm: 10 },
                            height: { xs: 8, sm: 10 },
                            borderRadius: '50%',
                            bgcolor: '#28ca42',
                            boxShadow: '0 0 8px #28ca42',
                            animation: 'pulse 2s infinite',
                            animationDelay: '1s',
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            ml: 1.5,
                            color: theme.palette.info.main,
                            fontWeight: 600,
                            fontSize: { xs: '0.65rem', sm: '0.7rem' },
                            textShadow: `0 0 5px ${alpha(theme.palette.info.main, 0.5)}`,
                          }}
                        >
                          terminal
                        </Typography>
                      </Stack>

                      <Box sx={{ position: 'relative', zIndex: 2 }}>
                        <Typography
                          sx={{
                            color: theme.palette.primary.main,
                            fontSize: { xs: '0.75rem', sm: '0.85rem' },
                            fontFamily: 'monospace',
                            mb: 0.5,
                            textShadow: `0 0 8px ${alpha(theme.palette.primary.main, 0.3)}`,
                          }}
                        >
                          $ npm run dev
                        </Typography>
                        <Typography
                          sx={{
                            color: theme.palette.success.main,
                            fontSize: { xs: '0.7rem', sm: '0.75rem' },
                            fontFamily: 'monospace',
                            mb: 0.3,
                            textShadow: `0 0 5px ${alpha(theme.palette.success.main, 0.3)}`,
                          }}
                        >
                          {`> Building...`}
                        </Typography>
                        <Typography
                          sx={{
                            color: theme.palette.info.main,
                            fontSize: { xs: '0.7rem', sm: '0.75rem' },
                            fontFamily: 'monospace',
                            mb: 0.3,
                            textShadow: `0 0 5px ${alpha(theme.palette.info.main, 0.3)}`,
                          }}
                        >
                          {`> Server ready 🚀`}
                        </Typography>
                        
                        <Box
                          sx={{
                            width: { xs: 6, sm: 8 },
                            height: { xs: 12, sm: 16 },
                            bgcolor: theme.palette.primary.main,
                            animation: 'blink 1s infinite',
                            boxShadow: `0 0 8px ${alpha(theme.palette.primary.main, 0.5)}`,
                          }}
                        />
                      </Box>
                    </Stack>
                  </Paper>
                </m.div>

                {/* Mobile Stats */}
                <m.div
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.7,
                      delay: 0.4,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{ once: true, margin: '-50px' }}
                >
                  <Grid container spacing={{ xs: 1.5, sm: 2 }}>
                    {STATS.map((stat, index) => (
                      <Grid key={stat.label} xs={6} sm={3}>
                        <m.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                            transition: {
                              duration: 0.5,
                              delay: index * 0.1,
                              ease: [0.34, 1.56, 0.64, 1],
                            },
                          }}
                          viewport={{ once: true }}
                        >
                          <Paper
                            sx={{
                              p: { xs: 1.5, sm: 2 },
                              textAlign: 'center',
                              bgcolor: alpha(theme.palette.grey[800], 0.5),
                              border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                              borderRadius: { xs: 1.5, sm: 2 },
                              backdropFilter: 'blur(10px)',
                              minHeight: { xs: 80, sm: 100 },
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center',
                              '&:hover': {
                                transform: 'translateY(-2px) scale(1.02)',
                                boxShadow: `0 6px 20px ${alpha(theme.palette.info.main, 0.2)}`,
                                borderColor: theme.palette.info.main,
                              },
                              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                            }}
                          >
                            <Iconify
                              icon={stat.icon}
                              width={{ xs: 20, sm: 24 }}
                              sx={{ color: theme.palette.info.main, mb: 0.5 }}
                            />
                            <Typography
                              variant="h5"
                              sx={{
                                fontWeight: 700,
                                color: 'white',
                                fontFamily: 'monospace',
                                fontSize: { xs: '1.1rem', sm: '1.3rem' },
                                mb: 0.3,
                              }}
                            >
                              {stat.number}
                            </Typography>
                            <Typography
                              variant="caption"
                              sx={{
                                color: 'grey.400',
                                fontSize: { xs: '0.65rem', sm: '0.7rem' },
                                fontFamily: 'monospace',
                                lineHeight: 1.2,
                              }}
                            >
                              {stat.label}
                            </Typography>
                          </Paper>
                        </m.div>
                      </Grid>
                    ))}
                  </Grid>
                </m.div>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
