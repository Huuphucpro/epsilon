'use client';

// import { useState } from 'react';
import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import LinearProgress from '@mui/material/LinearProgress';
// components
import { MotionViewport } from 'src/components/animate';
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

export default function PortfolioExperience() {
  const theme = useTheme();
  const { t } = useLocales();

  // const [currentTab, setCurrentTab] = useState('experience');

  // Get experiences data from translations
  const EXPERIENCES = t('portfolio.experience.experiences', { returnObjects: true }) as any[];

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
            '50%': { transform: 'translateY(-10px)' },
          },
          '@keyframes pulse': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0.5 },
          },
          '@keyframes glow': {
            '0%, 100%': { boxShadow: `0 0 20px ${alpha(theme.palette.warning.main, 0.3)}` },
            '50%': { boxShadow: `0 0 30px ${alpha(theme.palette.warning.main, 0.6)}` },
          },
          '@keyframes particle': {
            '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 0.8 },
            '50%': { opacity: 1 },
            '100%': { transform: 'translateY(-100px) translateX(50px) rotate(360deg)', opacity: 0 },
          },
          '@keyframes neonBlink': {
            '0%, 100%': { textShadow: `0 0 10px ${theme.palette.primary.main}` },
            '50%': {
              textShadow: `0 0 20px ${theme.palette.primary.main}, 0 0 30px ${theme.palette.secondary.main}`,
            },
          },
          '@keyframes dataFlow': {
            '0%': { transform: 'translateX(-100px)', opacity: 0 },
            '50%': { opacity: 1 },
            '100%': { transform: 'translateX(calc(100vw + 100px))', opacity: 0 },
          },
          '@keyframes gradientShift': {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' },
          },
        }}
      />
      <Box
        sx={{
          py: { xs: 10, md: 15 },
          position: 'relative',
          background: `
            radial-gradient(circle at 20% 20%, ${alpha(
              theme.palette.primary.main,
              0.1
            )} 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, ${alpha(
              theme.palette.secondary.main,
              0.1
            )} 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, ${alpha(
              theme.palette.warning.main,
              0.05
            )} 0%, transparent 50%),
            linear-gradient(135deg, 
              ${theme.palette.grey[900]} 0%, 
              ${alpha(theme.palette.grey[800], 0.95)} 25%,
              ${theme.palette.grey[900]} 50%,
              ${alpha(theme.palette.grey[800], 0.95)} 75%,
              ${theme.palette.grey[900]} 100%)
          `,
          backgroundSize: '400% 400%',
          animation: 'gradientShift 20s ease infinite',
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
                90deg,
                transparent,
                transparent 98px,
                ${alpha(theme.palette.primary.main, 0.03)} 98px,
                ${alpha(theme.palette.primary.main, 0.03)} 100px
              ),
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 98px,
                ${alpha(theme.palette.secondary.main, 0.03)} 98px,
                ${alpha(theme.palette.secondary.main, 0.03)} 100px
              )
            `,
            pointerEvents: 'none',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 30% 30%, ${alpha(
                theme.palette.warning.main,
                0.1
              )} 1px, transparent 1px),
              radial-gradient(circle at 70% 70%, ${alpha(
                theme.palette.primary.main,
                0.1
              )} 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px, 150px 150px',
            animation: 'float 8s ease-in-out infinite',
            pointerEvents: 'none',
          },
        }}
      >
        {/* Enhanced Matrix Effects */}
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
              content: '"▸ npm run experience ◂ git commit -m \\"career++\\" ◂ docker build ◂"',
              position: 'absolute',
              top: 0,
              color: alpha(theme.palette.warning.main, 0.08),
              fontSize: '0.7rem',
              fontFamily: 'monospace',
              animation: 'dataFlow 25s linear infinite',
              whiteSpace: 'nowrap',
            },
            '&::before': {
              left: '-100px',
              top: '20%',
              animationDelay: '0s',
            },
            '&::after': {
              left: '-100px',
              top: '60%',
              animationDelay: '12s',
            },
          }}
        />

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: 4,
              height: 4,
              borderRadius: '50%',
              bgcolor: theme.palette.primary.main,
              left: `${15 + i * 15}%`,
              top: `${20 + i * 10}%`,
              animation: 'particle 15s ease-in-out infinite',
              animationDelay: `${i * 2.5}s`,
              opacity: 0.6,
            }}
          />
        ))}

        <Container
          id="experience"
          component={MotionViewport}
          sx={{
            // Đảm bảo container có đủ không gian để animation hoạt động
            minHeight: 'auto',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Enhanced Header */}
          <Stack spacing={3} sx={{ textAlign: 'center', mb: { xs: 5, md: 10 } }}>
            <m.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: alpha(theme.palette.warning.main, 0.8),
                  fontFamily: 'monospace',
                  fontSize: '0.9rem',
                  letterSpacing: 2,
                  textShadow: `0 0 10px ${alpha(theme.palette.warning.main, 0.3)}`,
                }}
              >
                <Iconify icon="material-symbols:work-history" sx={{ mr: 1 }} />
                git log --oneline --graph --decorate
              </Typography>
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontFamily: 'monospace',
                  fontSize: { xs: '2.5rem', md: '4rem' },
                  fontWeight: 800,
                  background: `linear-gradient(45deg, 
                    ${theme.palette.primary.main}, 
                    ${theme.palette.warning.main}, 
                    ${theme.palette.secondary.main},
                    ${theme.palette.primary.main}
                  )`,
                  backgroundSize: '300% 300%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  animation: 'gradientShift 8s ease infinite, float 3s ease-in-out infinite',
                  textShadow: `0 0 40px ${alpha(theme.palette.primary.main, 0.3)}`,
                  position: 'relative',
                  '&::before': {
                    content: '"&lt;Experience /&gt;"',
                    position: 'absolute',
                    top: 4,
                    left: 4,
                    background: 'transparent',
                    WebkitTextFillColor: alpha(theme.palette.primary.main, 0.1),
                    zIndex: -1,
                  },
                }}
              >
                &lt;{t('portfolio.experience.title')} /&gt;
              </Typography>
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Paper
                sx={{
                  p: 4,
                  maxWidth: 700,
                  mx: 'auto',
                  background: `linear-gradient(135deg, 
                    ${alpha(theme.palette.grey[900], 0.9)}, 
                    ${alpha(theme.palette.grey[800], 0.9)}
                  )`,
                  border: `1px solid ${alpha(theme.palette.warning.main, 0.3)}`,
                  borderRadius: 3,
                  backdropFilter: 'blur(20px)',
                  boxShadow: `
                    0 20px 40px ${alpha(theme.palette.common.black, 0.3)},
                    inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                  `,
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: `linear-gradient(90deg, 
                      transparent, 
                      ${alpha(theme.palette.warning.main, 0.1)}, 
                      transparent
                    )`,
                    animation: 'dataFlow 8s ease-in-out infinite',
                  },
                  '&:hover': {
                    borderColor: theme.palette.warning.main,
                    boxShadow: `
                      0 20px 40px ${alpha(theme.palette.warning.main, 0.2)},
                      inset 0 1px 0 ${alpha(theme.palette.common.white, 0.2)}
                    `,
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.4s ease',
                }}
              >
                <Typography
                  sx={{
                    color: 'grey.300',
                    fontFamily: 'monospace',
                    fontSize: '1.1rem',
                    lineHeight: 1.8,
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      color: theme.palette.warning.main,
                      textShadow: `0 0 10px ${alpha(theme.palette.warning.main, 0.5)}`,
                    }}
                  >
                    {'\u002F\u002F'}
                  </Box>{' '}
                  {t('portfolio.experience.description')}
                </Typography>
              </Paper>
            </m.div>
          </Stack>

          {/* Experience Cards */}
          <Box sx={{ position: 'relative' }}>
            <Stack spacing={6} alignItems="center">
              {EXPERIENCES.map((experience, index) => (
                <m.div
                  key={experience.id}
                  initial={{ opacity: 0, y: 80, scale: 0.9 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.8,
                      delay: index * 0.1,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  viewport={{
                    once: true,
                    margin: '-50px',
                    amount: 0.3,
                  }}
                  style={{
                    width: '100%',
                    maxWidth: 900,
                  }}
                >
                  <Box
                    sx={{
                      width: '100%',
                      position: 'relative',
                      '&::before':
                        index < EXPERIENCES.length - 1
                          ? {
                              content: '""',
                              position: 'absolute',
                              left: '50%',
                              bottom: -24,
                              width: 3,
                              height: 48,
                              bgcolor: alpha(theme.palette.grey[600], 0.3),
                              transform: 'translateX(-50%)',
                              zIndex: 1,
                            }
                          : {},
                    }}
                  >
                    {/* Experience Dot */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 2,
                      }}
                    >
                      <m.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{
                          scale: 1,
                          rotate: 0,
                          transition: {
                            duration: 0.6,
                            delay: index * 0.1 + 0.2,
                            type: 'spring',
                            stiffness: 300,
                            damping: 20,
                          },
                        }}
                        viewport={{ once: true }}
                      >
                        <Box
                          sx={{
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            bgcolor: experience.color,
                            border: `3px solid ${alpha(experience.color, 0.3)}`,
                            boxShadow: `0 0 20px ${alpha(experience.color, 0.5)}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            animation:
                              experience.status === 'current'
                                ? 'glow 3s ease-in-out infinite'
                                : 'none',
                          }}
                        >
                          <Stack alignItems="center" spacing={0.5}>
                            <Iconify
                              icon={
                                experience.status === 'current'
                                  ? 'material-symbols:work'
                                  : 'material-symbols:check-circle'
                              }
                              sx={{ color: 'white', width: 24, height: 24 }}
                            />
                            {experience.status === 'current' && (
                              <Box
                                sx={{
                                  width: 4,
                                  height: 4,
                                  borderRadius: '50%',
                                  bgcolor: '#4ade80',
                                  animation: 'pulse 2s infinite',
                                }}
                              />
                            )}
                          </Stack>
                        </Box>
                      </m.div>
                    </Box>

                    {/* Experience Card */}
                    <Paper
                      sx={{
                        p: 4,
                        pt: 6,
                        background: `
                          linear-gradient(135deg, 
                            ${alpha(theme.palette.grey[900], 0.95)}, 
                            ${alpha(theme.palette.grey[800], 0.9)}
                          )
                        `,
                        border: `1px solid ${alpha(experience.color, 0.4)}`,
                        borderRadius: 3,
                        position: 'relative',
                        backdropFilter: 'blur(20px)',
                        boxShadow: `
                          0 20px 40px ${alpha(theme.palette.common.black, 0.4)},
                          0 0 0 1px ${alpha(experience.color, 0.1)},
                          inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                        `,
                        overflow: 'hidden',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: `
                            radial-gradient(circle at 20% 20%, ${alpha(
                              experience.color,
                              0.05
                            )} 0%, transparent 50%),
                            linear-gradient(135deg, 
                              ${alpha(experience.color, 0.02)} 0%, 
                              transparent 50%,
                              ${alpha(experience.color, 0.02)} 100%
                            )
                          `,
                          pointerEvents: 'none',
                          zIndex: 0,
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: '-100%',
                          width: '100%',
                          height: '2px',
                          background: `linear-gradient(90deg, 
                            transparent, 
                            ${experience.color}, 
                            transparent
                          )`,
                          transition: 'all 0.6s ease',
                          zIndex: 1,
                        },
                        '&:hover': {
                          borderColor: experience.color,
                          boxShadow: `
                            0 30px 60px ${alpha(experience.color, 0.15)},
                            0 0 0 1px ${alpha(experience.color, 0.3)},
                            inset 0 1px 0 ${alpha(theme.palette.common.white, 0.2)},
                            0 0 40px ${alpha(experience.color, 0.2)}
                          `,
                          transform: 'translateY(-4px) scale(1.02)',
                          '&::after': {
                            left: '100%',
                          },
                          '& .experience-dot': {
                            transform: 'scale(1.2) rotate(360deg)',
                            boxShadow: `0 0 30px ${alpha(experience.color, 0.6)}`,
                          },
                          '& .tech-chip': {
                            transform: 'translateY(-2px) scale(1.05)',
                          },
                          '& .terminal-dot': {
                            transform: 'scale(1.2)',
                          },
                        },
                        transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    >
                      {/* Enhanced Terminal Header */}
                      <Box
                        sx={{
                          background: `linear-gradient(90deg, 
                            ${alpha(theme.palette.grey[800], 0.8)}, 
                            ${alpha(theme.palette.grey[700], 0.6)}
                          )`,
                          borderRadius: '8px 8px 0 0',
                          p: 2,
                          mb: 3,
                          border: `1px solid ${alpha(experience.color, 0.2)}`,
                          borderBottom: 'none',
                          position: 'relative',
                          overflow: 'hidden',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '1px',
                            background: `linear-gradient(90deg, 
                              transparent, 
                              ${experience.color}, 
                              transparent
                            )`,
                          },
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={1.5}
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Stack direction="row" spacing={1}>
                              <Box
                                className="terminal-dot"
                                sx={{
                                  width: 12,
                                  height: 12,
                                  borderRadius: '50%',
                                  bgcolor: '#ff5f57',
                                  boxShadow: `0 0 8px ${alpha('#ff5f57', 0.4)}`,
                                  transition: 'all 0.3s ease',
                                  cursor: 'pointer',
                                  '&:hover': {
                                    boxShadow: `0 0 15px ${alpha('#ff5f57', 0.8)}`,
                                  },
                                }}
                              />
                              <Box
                                className="terminal-dot"
                                sx={{
                                  width: 12,
                                  height: 12,
                                  borderRadius: '50%',
                                  bgcolor: '#ffbd2e',
                                  boxShadow: `0 0 8px ${alpha('#ffbd2e', 0.4)}`,
                                  transition: 'all 0.3s ease',
                                  cursor: 'pointer',
                                  '&:hover': {
                                    boxShadow: `0 0 15px ${alpha('#ffbd2e', 0.8)}`,
                                  },
                                }}
                              />
                              <Box
                                className="terminal-dot"
                                sx={{
                                  width: 12,
                                  height: 12,
                                  borderRadius: '50%',
                                  bgcolor: '#28ca42',
                                  boxShadow: `0 0 8px ${alpha('#28ca42', 0.4)}`,
                                  transition: 'all 0.3s ease',
                                  cursor: 'pointer',
                                  '&:hover': {
                                    boxShadow: `0 0 15px ${alpha('#28ca42', 0.8)}`,
                                  },
                                }}
                              />
                            </Stack>

                            <Box
                              sx={{
                                mx: 2,
                                width: '1px',
                                height: 20,
                                bgcolor: alpha(experience.color, 0.3),
                              }}
                            />

                            <Typography
                              variant="body2"
                              sx={{
                                color: alpha(experience.color, 0.9),
                                fontFamily: 'monospace',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                              }}
                            >
                              <Iconify
                                icon="material-symbols:terminal"
                                sx={{ width: 16, height: 16 }}
                              />
                              {experience.company.toLowerCase().replace(/\s+/g, '-')}.log
                            </Typography>
                          </Stack>

                          {experience.status === 'current' && (
                            <Chip
                              label="● LIVE"
                              size="small"
                              sx={{
                                bgcolor: alpha('#4ade80', 0.15),
                                color: '#4ade80',
                                fontFamily: 'monospace',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                border: `1px solid ${alpha('#4ade80', 0.3)}`,
                                boxShadow: `0 0 10px ${alpha('#4ade80', 0.2)}`,
                                animation: 'neonBlink 2s ease-in-out infinite',
                                '&:hover': {
                                  bgcolor: alpha('#4ade80', 0.25),
                                  transform: 'scale(1.05)',
                                },
                                transition: 'all 0.3s ease',
                              }}
                            />
                          )}
                        </Stack>
                      </Box>

                      <Stack spacing={3}>
                        {/* Enhanced Job Header */}
                        <Box
                          sx={{
                            background: `linear-gradient(135deg, 
                              ${alpha(experience.color, 0.05)}, 
                              transparent
                            )`,
                            borderRadius: 2,
                            p: 3,
                            border: `1px solid ${alpha(experience.color, 0.1)}`,
                            position: 'relative',
                            overflow: 'hidden',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '4px',
                              height: '100%',
                              background: `linear-gradient(180deg, 
                                ${experience.color}, 
                                ${alpha(experience.color, 0.3)}
                              )`,
                              borderRadius: '0 2px 2px 0',
                            },
                          }}
                        >
                          <Stack spacing={2}>
                            <Typography
                              variant="h4"
                              sx={{
                                fontWeight: 800,
                                color: 'white',
                                fontFamily: 'monospace',
                                fontSize: { xs: '1.4rem', md: '1.6rem' },
                                textShadow: `0 2px 4px ${alpha(theme.palette.common.black, 0.3)}`,
                                lineHeight: 1.2,
                                letterSpacing: '-0.5px',
                              }}
                            >
                              {experience.role}
                            </Typography>

                            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 1,
                                  px: 2,
                                  py: 1,
                                  borderRadius: 2,
                                  background: `linear-gradient(45deg, 
                                    ${alpha(experience.color, 0.1)}, 
                                    ${alpha(experience.color, 0.05)}
                                  )`,
                                  border: `1px solid ${alpha(experience.color, 0.2)}`,
                                }}
                              >
                                <Iconify
                                  icon="material-symbols:business-center"
                                  sx={{
                                    width: 18,
                                    height: 18,
                                    color: experience.color,
                                    filter: `drop-shadow(0 0 4px ${alpha(experience.color, 0.5)})`,
                                  }}
                                />
                                <Typography
                                  variant="h6"
                                  sx={{
                                    color: experience.color,
                                    fontFamily: 'monospace',
                                    fontWeight: 700,
                                    fontSize: '1.1rem',
                                    textShadow: `0 0 8px ${alpha(experience.color, 0.4)}`,
                                  }}
                                >
                                  {experience.company}
                                </Typography>
                              </Box>

                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 1,
                                  px: 2,
                                  py: 1,
                                  borderRadius: 2,
                                  background: alpha(theme.palette.grey[700], 0.3),
                                  border: `1px solid ${alpha(theme.palette.grey[600], 0.3)}`,
                                }}
                              >
                                <Iconify
                                  icon="material-symbols:schedule"
                                  sx={{
                                    width: 16,
                                    height: 16,
                                    color: alpha(theme.palette.common.white, 0.8),
                                  }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: alpha(theme.palette.common.white, 0.8),
                                    fontFamily: 'monospace',
                                    fontSize: '0.9rem',
                                    fontWeight: 600,
                                  }}
                                >
                                  {experience.period}
                                </Typography>
                              </Box>
                            </Stack>
                          </Stack>
                        </Box>

                        {/* Description */}
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'white',
                              fontWeight: 600,
                              mb: 2,
                              fontFamily: 'monospace',
                            }}
                          >
                            <Iconify icon="material-symbols:code" sx={{ mr: 1, width: 16 }} />
                            Key Responsibilities:
                          </Typography>
                          <Stack spacing={1.5}>
                            {experience.description.map((desc: string, idx: number) => (
                              <Stack key={idx} direction="row" spacing={2} alignItems="flex-start">
                                <Box
                                  sx={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: '50%',
                                    bgcolor: experience.color,
                                    mt: 1,
                                    flexShrink: 0,
                                    animation: 'pulse 2s infinite',
                                    animationDelay: `${idx * 0.3}s`,
                                  }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: 'grey.300',
                                    lineHeight: 1.6,
                                    fontFamily: 'monospace',
                                    fontSize: '0.9rem',
                                  }}
                                >
                                  {desc}
                                </Typography>
                              </Stack>
                            ))}
                          </Stack>
                        </Box>

                        {/* Enhanced Technologies */}
                        <Box
                          sx={{
                            background: `linear-gradient(135deg, 
                              ${alpha(theme.palette.grey[800], 0.4)}, 
                              ${alpha(theme.palette.grey[700], 0.2)}
                            )`,
                            borderRadius: 2,
                            p: 3,
                            border: `1px solid ${alpha(theme.palette.grey[600], 0.3)}`,
                            position: 'relative',
                            overflow: 'hidden',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '2px',
                              background: `linear-gradient(90deg, 
                                ${experience.color}, 
                                ${alpha(experience.color, 0.3)}, 
                                transparent
                              )`,
                            },
                          }}
                        >
                          <Stack spacing={3}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  width: 32,
                                  height: 32,
                                  borderRadius: 2,
                                  background: `linear-gradient(45deg, 
                                    ${alpha(experience.color, 0.2)}, 
                                    ${alpha(experience.color, 0.1)}
                                  )`,
                                  border: `1px solid ${alpha(experience.color, 0.3)}`,
                                }}
                              >
                                <Iconify
                                  icon="material-symbols:memory"
                                  sx={{
                                    width: 18,
                                    height: 18,
                                    color: experience.color,
                                    filter: `drop-shadow(0 0 4px ${alpha(experience.color, 0.5)})`,
                                  }}
                                />
                              </Box>
                              <Typography
                                variant="h6"
                                sx={{
                                  color: 'white',
                                  fontWeight: 700,
                                  fontFamily: 'monospace',
                                  fontSize: '1.1rem',
                                }}
                              >
                                Technology Stack
                              </Typography>
                              <Box
                                sx={{
                                  flex: 1,
                                  height: '1px',
                                  background: `linear-gradient(90deg, 
                                  ${alpha(experience.color, 0.5)}, 
                                  transparent
                                )`,
                                }}
                              />
                            </Box>

                            <Box
                              sx={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                                gap: 1.5,
                              }}
                            >
                              {experience.technologies.map((tech: string, techIdx: number) => (
                                <Chip
                                  key={tech}
                                  className="tech-chip"
                                  label={tech}
                                  sx={{
                                    bgcolor: alpha(experience.color, 0.08),
                                    color: experience.color,
                                    border: `1px solid ${alpha(experience.color, 0.25)}`,
                                    fontFamily: 'monospace',
                                    fontSize: '0.8rem',
                                    fontWeight: 600,
                                    height: 36,
                                    backdropFilter: 'blur(10px)',
                                    boxShadow: `
                                      0 2px 8px ${alpha(experience.color, 0.1)},
                                      inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                                    `,
                                    position: 'relative',
                                    overflow: 'hidden',
                                    '&::before': {
                                      content: '""',
                                      position: 'absolute',
                                      top: 0,
                                      left: '-100%',
                                      width: '100%',
                                      height: '100%',
                                      background: `linear-gradient(90deg, 
                                        transparent, 
                                        ${alpha(experience.color, 0.2)}, 
                                        transparent
                                      )`,
                                      transition: 'left 0.5s ease',
                                    },
                                    '&:hover': {
                                      bgcolor: alpha(experience.color, 0.15),
                                      borderColor: experience.color,
                                      color: 'white',
                                      boxShadow: `
                                        0 6px 20px ${alpha(experience.color, 0.25)},
                                        0 0 0 1px ${alpha(experience.color, 0.5)},
                                        inset 0 1px 0 ${alpha(theme.palette.common.white, 0.2)}
                                      `,
                                      transform: 'translateY(-2px) scale(1.02)',
                                      '&::before': {
                                        left: '100%',
                                      },
                                    },
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    animationDelay: `${techIdx * 0.05}s`,
                                  }}
                                />
                              ))}
                            </Box>
                          </Stack>
                        </Box>

                        {/* Enhanced Achievements */}
                        <Box
                          sx={{
                            background: `linear-gradient(135deg, 
                              ${alpha('#4ade80', 0.05)}, 
                              transparent
                            )`,
                            borderRadius: 2,
                            p: 3,
                            border: `1px solid ${alpha('#4ade80', 0.2)}`,
                            position: 'relative',
                            overflow: 'hidden',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              width: '4px',
                              height: '100%',
                              background: `linear-gradient(180deg, 
                                #4ade80, 
                                ${alpha('#4ade80', 0.3)}
                              )`,
                              borderRadius: '2px 0 0 2px',
                            },
                          }}
                        >
                          <Stack spacing={3}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  width: 32,
                                  height: 32,
                                  borderRadius: 2,
                                  background: `linear-gradient(45deg, 
                                    ${alpha('#4ade80', 0.2)}, 
                                    ${alpha('#4ade80', 0.1)}
                                  )`,
                                  border: `1px solid ${alpha('#4ade80', 0.3)}`,
                                  boxShadow: `0 0 10px ${alpha('#4ade80', 0.2)}`,
                                }}
                              >
                                <Iconify
                                  icon="material-symbols:emoji-events"
                                  sx={{
                                    width: 18,
                                    height: 18,
                                    color: '#4ade80',
                                    filter: `drop-shadow(0 0 4px ${alpha('#4ade80', 0.5)})`,
                                  }}
                                />
                              </Box>
                              <Typography
                                variant="h6"
                                sx={{
                                  color: 'white',
                                  fontWeight: 700,
                                  fontFamily: 'monospace',
                                  fontSize: '1.1rem',
                                }}
                              >
                                Key Achievements
                              </Typography>
                              <Box
                                sx={{
                                  flex: 1,
                                  height: '1px',
                                  background: `linear-gradient(90deg, 
                                  ${alpha('#4ade80', 0.5)}, 
                                  transparent
                                )`,
                                }}
                              />
                            </Box>

                            <Stack spacing={2.5}>
                              {experience.achievements.map((achievement: string, idx: number) => (
                                <Box
                                  key={idx}
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: 2,
                                    p: 2,
                                    borderRadius: 2,
                                    background: alpha(theme.palette.grey[800], 0.3),
                                    border: `1px solid ${alpha('#4ade80', 0.1)}`,
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                      background: alpha('#4ade80', 0.05),
                                      borderColor: alpha('#4ade80', 0.3),
                                      transform: 'translateX(4px)',
                                    },
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      width: 24,
                                      height: 24,
                                      borderRadius: '50%',
                                      bgcolor: alpha('#4ade80', 0.15),
                                      border: `2px solid ${alpha('#4ade80', 0.3)}`,
                                      flexShrink: 0,
                                      mt: 0.25,
                                    }}
                                  >
                                    <Iconify
                                      icon="material-symbols:check"
                                      sx={{
                                        color: '#4ade80',
                                        width: 14,
                                        height: 14,
                                        animation: 'pulse 3s infinite',
                                        animationDelay: `${idx * 0.3}s`,
                                      }}
                                    />
                                  </Box>
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color: alpha(theme.palette.common.white, 0.9),
                                      lineHeight: 1.7,
                                      fontFamily: 'monospace',
                                      fontSize: '0.95rem',
                                      flex: 1,
                                    }}
                                  >
                                    {achievement}
                                  </Typography>
                                </Box>
                              ))}
                            </Stack>
                          </Stack>
                        </Box>

                        {/* Experience Progress */}
                        <Box>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{ mb: 1 }}
                          >
                            <Typography
                              variant="caption"
                              sx={{
                                color: 'grey.400',
                                fontFamily: 'monospace',
                              }}
                            >
                              Experience Level:
                            </Typography>
                            <Typography
                              variant="caption"
                              sx={{
                                color: experience.color,
                                fontFamily: 'monospace',
                                fontWeight: 600,
                              }}
                            >
                              {experience.status === 'current' ? 'Active' : 'Completed'}
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={experience.status === 'current' ? 85 : 100}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              bgcolor: alpha(theme.palette.grey[700], 0.3),
                              '& .MuiLinearProgress-bar': {
                                bgcolor: experience.color,
                                borderRadius: 4,
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </Paper>
                  </Box>
                </m.div>
              ))}
            </Stack>
          </Box>

          {/* Career Summary */}
          <m.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
              },
            }}
            viewport={{
              once: true,
              margin: '-50px',
            }}
          >
            <Paper
              sx={{
                p: 4,
                mt: 8,
                bgcolor: alpha(theme.palette.grey[900], 0.8),
                border: `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
                borderRadius: 2,
                textAlign: 'center',
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  color: 'white',
                  fontWeight: 700,
                  mb: 2,
                  fontFamily: 'monospace',
                }}
              >
                <Iconify icon="material-symbols:trending-up" sx={{ mr: 1 }} />
                Career Journey Summary
              </Typography>
              <Typography
                sx={{
                  color: 'grey.300',
                  fontFamily: 'monospace',
                  fontSize: '1rem',
                  lineHeight: 1.6,
                }}
              >
                <Box component="span" sx={{ color: theme.palette.success.main }}>
                  {'\u002F\u002F'}
                </Box>{' '}
                From Junior Developer to Senior NodeJS Engineer & DevOps Specialist - expertise
                spanning
                <br />
                backend development, distributed systems, financial systems, and DevOps
                infrastructure.
              </Typography>

              <Stack direction="row" spacing={4} justifyContent="center" sx={{ mt: 3 }}>
                {[
                  { label: 'Companies', value: '4+', icon: 'material-symbols:business-center' },
                  { label: 'Years Experience', value: '3+', icon: 'material-symbols:schedule' },
                  { label: 'Projects', value: '15+', icon: 'material-symbols:folder-code' },
                  { label: 'Technologies', value: '25+', icon: 'material-symbols:settings' },
                ].map((stat, idx) => (
                  <m.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{
                      opacity: 1,
                      scale: 1,
                      transition: {
                        duration: 0.5,
                        delay: idx * 0.1,
                        type: 'spring',
                        stiffness: 150,
                      },
                    }}
                    viewport={{ once: true }}
                  >
                    <Stack alignItems="center" spacing={1}>
                      <Iconify
                        icon={stat.icon}
                        sx={{ color: theme.palette.success.main, width: 32 }}
                      />
                      <Typography
                        variant="h4"
                        sx={{
                          color: 'white',
                          fontWeight: 700,
                          fontFamily: 'monospace',
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'grey.400',
                          fontFamily: 'monospace',
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Stack>
                  </m.div>
                ))}
              </Stack>
            </Paper>
          </m.div>
        </Container>
      </Box>
    </>
  );
}
