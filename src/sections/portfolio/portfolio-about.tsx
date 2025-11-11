'use client';

import { m } from 'framer-motion';
import { useState, useMemo } from 'react';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import CircularProgress from '@mui/material/CircularProgress';
import Tooltip from '@mui/material/Tooltip';
// components
import { MotionViewport } from 'src/components/animate';
import Iconify from 'src/components/iconify';
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

// Helper function to get skill level value
const getSkillLevel = (level: string) => {
  const levels: { [key: string]: number } = {
    beginner: 25,
    intermediate: 50,
    advanced: 75,
    expert: 90,
    master: 100,
  };
  return levels[level.toLowerCase()] || 50;
};

export default function PortfolioAbout() {
  const theme = useTheme();
  const { t } = useLocales();

  // Dashboard state management
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'stats'>('grid');

  // Get data from translations
  const TECH_CATEGORIES = t('portfolio.about.tech_categories', { returnObjects: true }) as any[];
  const INFO_CARDS = t('portfolio.about.info_cards', { returnObjects: true }) as any[];
  const ACHIEVEMENTS = t('portfolio.about.achievements', { returnObjects: true }) as any[];

  // Processed data for dashboard
  const allSkills = useMemo(
    () =>
      TECH_CATEGORIES.flatMap((category) =>
        category.skills.map((skill: any) => ({
          ...skill,
          category: category.title,
          categoryColor: category.color,
          categoryIcon: category.icon,
          levelValue: getSkillLevel(skill.level),
        }))
      ),
    [TECH_CATEGORIES]
  );

  // Filtered skills based on search and filters
  const filteredSkills = useMemo(
    () =>
      allSkills.filter((skill) => {
        const matchesSearch =
          skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          skill.description.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesSearch;
      }),
    [allSkills, searchQuery]
  );

  return (
    <>
      <GlobalStyles
        styles={{
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-10px)' },
          },
          '@keyframes pulse': {
            '0%, 100%': { opacity: 1 },
            '50%': { opacity: 0.5 },
          },
          '@keyframes glow': {
            '0%, 100%': {
              boxShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.3)}`,
            },
            '50%': {
              boxShadow: `0 0 40px ${alpha(theme.palette.primary.main, 0.6)}`,
            },
          },
          '@keyframes shimmer': {
            '0%': { transform: 'translateX(-100%)' },
            '100%': { transform: 'translateX(100%)' },
          },
        }}
      />

      <Box
        sx={{
          py: { xs: 10, md: 15 },
          position: 'relative',
          background: `
            radial-gradient(circle at 20% 50%, ${alpha(
              theme.palette.primary.main,
              0.1
            )} 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, ${alpha(
              theme.palette.secondary.main,
              0.1
            )} 0%, transparent 50%),
            linear-gradient(135deg, 
              ${theme.palette.grey[900]} 0%, 
              ${theme.palette.grey[800]} 50%,
              ${theme.palette.grey[900]} 100%)
          `,
          color: theme.palette.common.white,
          overflow: 'hidden',
          minHeight: '100vh',
        }}
      >
        <Container id="about" component={MotionViewport} maxWidth="xl">
          {/* Enhanced Header */}
          <Stack spacing={4} sx={{ textAlign: 'center', mb: { xs: 8, md: 12 } }}>
            <m.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
              }}
              viewport={{ once: true, margin: '-200px' }}
            >
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '3rem', md: '4.5rem', lg: '5.5rem' },
                  fontWeight: 800,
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
                  letterSpacing: '2px',
                }}
              >
                &lt;{t('portfolio.about.title')} /&gt;
              </Typography>
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
              }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <Box
                sx={{
                  maxWidth: 900,
                  mx: 'auto',
                  p: 4,
                  borderRadius: 3,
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
                  variant="h4"
                  sx={{
                    color: 'grey.200',
                    lineHeight: 1.6,
                    fontSize: { xs: '1.2rem', md: '1.5rem' },
                    textAlign: 'center',
                  }}
                >
                  {t('portfolio.about.description')}
                </Typography>
              </Box>
            </m.div>
          </Stack>

          {/* Main Content - Enhanced 3 Column Layout */}
          <Grid container spacing={8} sx={{ mb: { xs: 10, md: 15 } }}>
            {/* Left: Developer Profile - Enhanced */}
            <Grid xs={12} lg={4}>
              <m.div
                initial={{ opacity: 0, x: -80, rotateY: -15 }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  rotateY: 0,
                  transition: { duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] },
                }}
                viewport={{ once: true, margin: '-100px' }}
                whileHover={{ y: -10, rotateY: 5, transition: { duration: 0.3 } }}
              >
                <Stack spacing={4}>
                  <Box
                    sx={{
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: -2,
                        left: -2,
                        right: -2,
                        bottom: -2,
                        background: `linear-gradient(45deg, 
                          ${theme.palette.primary.main}, 
                          ${theme.palette.secondary.main}, 
                          ${theme.palette.info.main}
                        )`,
                        borderRadius: 3,
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        zIndex: 0,
                      },
                      '&:hover::before': {
                        opacity: 0.7,
                      },
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{
                        fontFamily: 'monospace',
                        fontWeight: 700,
                        color: 'white',
                        mb: 3,
                        position: 'relative',
                        zIndex: 1,
                        textShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.5)}`,
                      }}
                    >
                      <Iconify
                        icon="vscode-icons:file-type-js"
                        sx={{ mr: 1, verticalAlign: 'top' }}
                      />
                      developer.js
                    </Typography>

                    <Paper
                      sx={{
                        p: 4,
                        position: 'relative',
                        zIndex: 1,
                        background: `
                          linear-gradient(135deg, 
                            ${alpha(theme.palette.grey[900], 0.95)}, 
                            ${alpha(theme.palette.grey[800], 0.85)}
                          )
                        `,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                        borderRadius: 3,
                        fontFamily: 'monospace',
                        overflow: 'hidden',
                        backdropFilter: 'blur(30px)',
                        boxShadow: `
                          0 25px 50px ${alpha(theme.palette.common.black, 0.4)},
                          0 0 0 1px ${alpha(theme.palette.primary.main, 0.1)},
                          inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                        `,
                        '&:hover': {
                          borderColor: theme.palette.primary.main,
                          boxShadow: `
                            0 30px 60px ${alpha(theme.palette.primary.main, 0.2)},
                            0 0 0 1px ${alpha(theme.palette.primary.main, 0.3)},
                            inset 0 1px 0 ${alpha(theme.palette.common.white, 0.2)}
                          `,
                        },
                        transition: 'all 0.4s ease',
                      }}
                    >
                      {/* Terminal Header */}
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{
                          mb: 4,
                          p: 2,
                          mx: -2,
                          mt: -2,
                          background: `linear-gradient(90deg, 
                            ${alpha(theme.palette.grey[800], 0.8)}, 
                            ${alpha(theme.palette.grey[700], 0.6)}
                          )`,
                          borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                        }}
                      >
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            bgcolor: '#ff5f57',
                            animation: 'pulse 2s infinite',
                          }}
                        />
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            bgcolor: '#ffbd2e',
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
                            textShadow: `0 0 5px ${alpha(theme.palette.primary.main, 0.5)}`,
                          }}
                        >
                          developer.js
                        </Typography>
                      </Stack>

                      {/* Code Content */}
                      <Box sx={{ fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: 1.8 }}>
                        <Typography
                          component="div"
                          sx={{ color: theme.palette.secondary.main, mb: 1 }}
                        >
                          <Box
                            component="span"
                            sx={{ color: theme.palette.info.main, fontWeight: 600 }}
                          >
                            const
                          </Box>{' '}
                          <Box
                            component="span"
                            sx={{ color: theme.palette.warning.main, fontWeight: 700 }}
                          >
                            developer
                          </Box>{' '}
                          = {'{'}
                        </Typography>
                        <Typography component="div" sx={{ pl: 3, color: 'grey.300', mb: 0.5 }}>
                          name:{' '}
                          <Box component="span" sx={{ color: theme.palette.success.main }}>
                            &quot;Võ Trúc Nhi&quot;
                          </Box>
                          ,
                        </Typography>
                        <Typography component="div" sx={{ pl: 3, color: 'grey.300', mb: 0.5 }}>
                          role:{' '}
                          <Box component="span" sx={{ color: theme.palette.success.main }}>
                            &quot;Senior NodeJS Engineer&quot;
                          </Box>
                          ,
                        </Typography>
                        <Typography component="div" sx={{ pl: 3, color: 'grey.300', mb: 0.5 }}>
                          experience:{' '}
                          <Box
                            component="span"
                            sx={{ color: theme.palette.primary.main, fontWeight: 700 }}
                          >
                            3
                          </Box>
                          ,
                        </Typography>
                        <Typography component="div" sx={{ pl: 3, color: 'grey.300', mb: 1 }}>
                          passion:{' '}
                          <Box component="span" sx={{ color: theme.palette.success.main }}>
                            &quot;Building scalable solutions&quot;
                          </Box>
                        </Typography>
                        <Typography component="div" sx={{ color: theme.palette.secondary.main }}>
                          {'}'};
                        </Typography>
                      </Box>
                    </Paper>
                  </Box>
                </Stack>
              </m.div>
            </Grid>

            {/* Center: Personal Info */}
            <Grid xs={12} lg={4}>
              <m.div
                initial={{ opacity: 0, y: 80, scale: 0.9 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
                }}
                viewport={{ once: true, margin: '-100px' }}
              >
                <Stack spacing={4}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: 'white',
                      textAlign: 'center',
                      textShadow: `0 0 20px ${alpha(theme.palette.secondary.main, 0.5)}`,
                    }}
                  >
                    <Iconify
                      icon="material-symbols:person"
                      sx={{ mr: 1, color: theme.palette.secondary.main }}
                    />
                    {t('portfolio.about.personal_info')}
                  </Typography>

                  {INFO_CARDS.map((card, index) => (
                    <m.div
                      key={card.label}
                      initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                        rotateX: 0,
                        transition: {
                          duration: 0.8,
                          delay: index * 0.1,
                          ease: [0.25, 0.46, 0.45, 0.94],
                        },
                      }}
                      viewport={{ once: true, margin: '-50px' }}
                      whileHover={{
                        y: -12,
                        scale: 1.05,
                        rotateY: 5,
                        transition: { duration: 0.3 },
                      }}
                    >
                      <Card
                        sx={{
                          p: 4,
                          background: `linear-gradient(135deg, 
                            ${alpha(theme.palette.grey[900], 0.9)}, 
                            ${alpha(theme.palette.grey[800], 0.7)}
                          )`,
                          border: `1px solid ${alpha(theme.palette.secondary.main, 0.3)}`,
                          borderRadius: 3,
                          backdropFilter: 'blur(25px)',
                          boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.4)}`,
                          '&:hover': {
                            borderColor: theme.palette.secondary.main,
                            boxShadow: `0 25px 50px ${alpha(theme.palette.secondary.main, 0.25)}`,
                          },
                          transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        }}
                      >
                        <Stack direction="row" spacing={3} alignItems="center">
                          <Box
                            sx={{
                              width: 50,
                              height: 50,
                              borderRadius: 2.5,
                              background: `linear-gradient(135deg, 
                                ${alpha(theme.palette.secondary.main, 0.2)}, 
                                ${alpha(theme.palette.info.main, 0.1)}
                              )`,
                              border: `2px solid ${alpha(theme.palette.secondary.main, 0.4)}`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Iconify
                              icon={card.icon}
                              sx={{ width: 24, height: 24, color: theme.palette.secondary.main }}
                            />
                          </Box>
                          <Box sx={{ flex: 1 }}>
                            <Typography
                              variant="body2"
                              sx={{
                                color: 'grey.400',
                                fontSize: '0.75rem',
                                mb: 0.5,
                                textTransform: 'uppercase',
                              }}
                            >
                              {card.label}
                            </Typography>
                            <Typography
                              variant="h6"
                              sx={{ color: 'white', fontWeight: 700, fontSize: '1rem', mb: 0.5 }}
                            >
                              {card.value}
                            </Typography>
                            <Typography
                              variant="caption"
                              sx={{ color: 'grey.500', fontSize: '0.7rem' }}
                            >
                              {card.description}
                            </Typography>
                          </Box>
                        </Stack>
                      </Card>
                    </m.div>
                  ))}
                </Stack>
              </m.div>
            </Grid>

            {/* Right: Achievements */}
            <Grid xs={12} lg={4}>
              <m.div
                initial={{ opacity: 0, x: 80, rotateY: 15 }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  rotateY: 0,
                  transition: { duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
                }}
                viewport={{ once: true, margin: '-100px' }}
                whileHover={{ y: -10, rotateY: -5, transition: { duration: 0.3 } }}
              >
                <Stack spacing={4}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: 'white',
                      textAlign: 'center',
                      textShadow: `0 0 20px ${alpha(theme.palette.info.main, 0.5)}`,
                    }}
                  >
                    <Iconify
                      icon="material-symbols:emoji-events"
                      sx={{ mr: 1, color: theme.palette.info.main }}
                    />
                    {t('portfolio.about.key_achievements')}
                  </Typography>

                  <Paper
                    sx={{
                      p: 4,
                      background: `linear-gradient(135deg, 
                        ${alpha(theme.palette.grey[900], 0.95)}, 
                        ${alpha(theme.palette.grey[800], 0.85)}
                      )`,
                      border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                      borderRadius: 3,
                      backdropFilter: 'blur(30px)',
                      boxShadow: `0 25px 50px ${alpha(theme.palette.common.black, 0.4)}`,
                      '&:hover': {
                        borderColor: theme.palette.info.main,
                        boxShadow: `0 30px 60px ${alpha(theme.palette.info.main, 0.2)}`,
                      },
                      transition: 'all 0.4s ease',
                    }}
                  >
                    <Stack spacing={3}>
                      {ACHIEVEMENTS.map((achievement, index) => (
                        <m.div
                          key={index}
                          initial={{ opacity: 0, x: 30, scale: 0.9 }}
                          whileInView={{
                            opacity: 1,
                            x: 0,
                            scale: 1,
                            transition: {
                              duration: 0.8,
                              delay: index * 0.1,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            },
                          }}
                          viewport={{ once: true }}
                          whileHover={{ x: 10, transition: { duration: 0.2 } }}
                        >
                          <Stack direction="row" spacing={3} alignItems="flex-start">
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                bgcolor: theme.palette.info.main,
                                mt: 1.5,
                                flexShrink: 0,
                                boxShadow: `0 0 10px ${alpha(theme.palette.info.main, 0.6)}`,
                                animation: 'pulse 3s infinite',
                                animationDelay: `${index * 0.2}s`,
                              }}
                            />
                            <Typography
                              variant="body2"
                              sx={{
                                color: 'grey.200',
                                lineHeight: 1.6,
                                fontSize: '0.9rem',
                                '&:hover': {
                                  color: 'white',
                                  textShadow: `0 0 5px ${alpha(theme.palette.info.main, 0.3)}`,
                                },
                                transition: 'all 0.3s ease',
                              }}
                            >
                              {achievement}
                            </Typography>
                          </Stack>
                        </m.div>
                      ))}
                    </Stack>
                  </Paper>
                </Stack>
              </m.div>
            </Grid>
          </Grid>

          {/* Interactive Skills Dashboard */}
          <Box sx={{ py: { xs: 8, md: 12 } }}>
            <m.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
              }}
              viewport={{ once: true, margin: '-100px' }}
            >
              {/* Dashboard Header */}
              <Stack spacing={3} sx={{ textAlign: 'center', mb: 6 }}>
                <Typography
                  variant="h2"
                  sx={{
                    color: 'white',
                    fontWeight: 800,
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    background: `linear-gradient(45deg, 
                      ${theme.palette.primary.main}, 
                      ${theme.palette.secondary.main}
                    )`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  <Iconify
                    icon="material-symbols:dashboard"
                    sx={{ mr: 2, color: theme.palette.primary.main }}
                  />
                  Skills Dashboard
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'grey.400',
                    maxWidth: 800,
                    mx: 'auto',
                    lineHeight: 1.6,
                  }}
                >
                  Interactive overview of technical expertise with real-time filtering and detailed
                  analytics
                </Typography>
              </Stack>

              {/* Main Content Area */}
              <Box
                sx={{
                  position: 'relative',
                }}
              >
                {/* Top Control Bar */}
                <Paper
                  sx={{
                    p: 3,
                    mb: 3,
                    background: `linear-gradient(135deg, 
                        ${alpha(theme.palette.grey[900], 0.95)}, 
                        ${alpha(theme.palette.grey[800], 0.9)}
                      )`,
                    border: `1px solid ${alpha(theme.palette.secondary.main, 0.2)}`,
                    borderRadius: 3,
                    backdropFilter: 'blur(20px)',
                    boxShadow: `0 10px 30px ${alpha(theme.palette.common.black, 0.3)}`,
                  }}
                >
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box>
                      <Typography
                        variant="h5"
                        sx={{
                          color: 'white',
                          fontWeight: 700,
                          mb: 0.5,
                        }}
                      >
                        {filteredSkills.length} Technologies Found
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'grey.400',
                          fontSize: '0.85rem',
                        }}
                      >
                        {searchQuery ? `Search: "${searchQuery}"` : 'All technologies'}
                      </Typography>
                    </Box>

                    {/* View Mode Toggle */}
                    <ToggleButtonGroup  
                      value={viewMode}
                      exclusive
                      onChange={(e, newMode) => newMode && setViewMode(newMode)}
                      sx={{
                        bgcolor: '#212B36',
                        '& .MuiToggleButton-root': {
                          border: `1px solid ${alpha(theme.palette.secondary.main, 0.3)}`,
                          color: 'grey.300',
                          px: 2,
                          py: 1,
                          '&.Mui-selected': {
                            bgcolor: alpha(theme.palette.secondary.main, 0.2),
                            color: theme.palette.secondary.main,
                            borderColor: theme.palette.secondary.main,
                          },
                          '&:hover': {
                            bgcolor: alpha(theme.palette.secondary.main, 0.1),
                          },
                        },
                      }}
                    >
                      <ToggleButton value="grid">
                        <Iconify icon="material-symbols:grid-view" sx={{ mr: 1 }} />
                        Grid
                      </ToggleButton>
                      <ToggleButton value="list">
                        <Iconify icon="material-symbols:list" sx={{ mr: 1 }} />
                        List
                      </ToggleButton>
                      <ToggleButton value="stats">
                        <Iconify icon="material-symbols:analytics" sx={{ mr: 1 }} />
                        Stats
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </Stack>
                </Paper>

                {/* Skills Content */}
                {viewMode === 'grid' && (
                  <Box
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      background: `
                           radial-gradient(circle at 10% 20%, ${alpha(
                             theme.palette.primary.main,
                             0.03
                           )} 0%, transparent 50%),
                           radial-gradient(circle at 90% 80%, ${alpha(
                             theme.palette.secondary.main,
                             0.03
                           )} 0%, transparent 50%),
                           linear-gradient(135deg, 
                             ${alpha(theme.palette.grey[900], 0.3)}, 
                             ${alpha(theme.palette.grey[800], 0.1)}
                           )
                         `,
                      border: `1px solid ${alpha(theme.palette.grey[700], 0.2)}`,
                      backdropFilter: 'blur(10px)',
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 2,
                        background: `linear-gradient(90deg, 
                             transparent, 
                             ${theme.palette.primary.main}, 
                             ${theme.palette.secondary.main}, 
                             transparent
                           )`,
                        animation: 'shimmer 3s ease-in-out infinite',
                      },
                    }}
                  >
                    <Grid container spacing={3}>
                      {filteredSkills.map((skill, index) => (
                        <Grid key={skill.name} xs={12} sm={6} lg={4}>
                          <m.div
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            whileInView={{
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              transition: {
                                duration: 0.5,
                                delay: index * 0.05,
                                ease: [0.25, 0.46, 0.45, 0.94],
                              },
                            }}
                            viewport={{ once: true, margin: '-20px' }}
                            whileHover={{
                              y: -8,
                              scale: 1.02,
                              transition: { duration: 0.3 },
                            }}
                          >
                            <Paper
                              sx={{
                                p: 3,
                                height: '100%',
                                background: `linear-gradient(135deg, 
                                  ${alpha(theme.palette.grey[900], 0.9)}, 
                                  ${alpha(theme.palette.grey[800], 0.7)}
                                )`,
                                border: `1px solid ${alpha(skill.categoryColor, 0.3)}`,
                                borderRadius: 3,
                                backdropFilter: 'blur(20px)',
                                boxShadow: `0 15px 35px ${alpha(theme.palette.common.black, 0.3)}`,
                                position: 'relative',
                                overflow: 'hidden',
                                '&::before': {
                                  content: '""',
                                  position: 'absolute',
                                  top: 0,
                                  left: 0,
                                  right: 0,
                                  height: 3,
                                  background: `linear-gradient(90deg, 
                                    ${skill.categoryColor}, 
                                    ${alpha(skill.categoryColor, 0.5)}, 
                                    transparent
                                  )`,
                                },
                                '&:hover': {
                                  borderColor: skill.categoryColor,
                                  boxShadow: `
                                    0 20px 40px ${alpha(theme.palette.common.black, 0.4)},
                                    0 0 30px ${alpha(skill.categoryColor, 0.2)}
                                  `,
                                },
                                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                              }}
                            >
                              <Stack spacing={3} sx={{ height: '100%' }}>
                                {/* Skill Header */}
                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                  <Box
                                    sx={{
                                      width: 56,
                                      height: 56,
                                      borderRadius: 3,
                                      background: `linear-gradient(135deg, 
                                         ${alpha(skill.categoryColor, 0.2)}, 
                                         ${alpha(skill.categoryColor, 0.05)}
                                       )`,
                                      border: `2px solid ${alpha(skill.categoryColor, 0.4)}`,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      flexShrink: 0,
                                      position: 'relative',
                                      '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        inset: -2,
                                        background: `linear-gradient(45deg, 
                                           ${skill.categoryColor}, 
                                           transparent, 
                                           ${alpha(skill.categoryColor, 0.6)}
                                         )`,
                                        borderRadius: 'inherit',
                                        opacity: 0,
                                        transition: 'opacity 0.3s ease',
                                        zIndex: -1,
                                      },
                                      '&:hover': {
                                        transform: 'scale(1.1)',
                                        boxShadow: `0 0 20px ${alpha(skill.categoryColor, 0.5)}`,
                                        '&::before': {
                                          opacity: 0.7,
                                        },
                                      },
                                      transition: 'all 0.3s ease',
                                    }}
                                  >
                                    <Iconify
                                      icon={skill.icon}
                                      sx={{
                                        width: 32,
                                        height: 32,
                                        color: skill.categoryColor,
                                        filter: `brightness(1.3) drop-shadow(0 0 8px ${alpha(
                                          skill.categoryColor,
                                          0.4
                                        )})`,
                                        transition: 'transform 0.3s ease',
                                        '&:hover': {
                                          transform: 'rotate(5deg) scale(1.1)',
                                        },
                                      }}
                                    />
                                  </Box>
                                  <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography
                                      variant="h6"
                                      sx={{
                                        color: 'white',
                                        fontWeight: 700,
                                        fontSize: '1.1rem',
                                        mb: 0.5,
                                        lineHeight: 1.2,
                                      }}
                                    >
                                      {skill.name}
                                    </Typography>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                      <Chip
                                        label={skill.category}
                                        size="small"
                                        icon={<Iconify icon={skill.categoryIcon} />}
                                        sx={{
                                          height: 24,
                                          fontSize: '0.7rem',
                                          bgcolor: alpha(skill.categoryColor, 0.15),
                                          color: skill.categoryColor,
                                          borderColor: alpha(skill.categoryColor, 0.3),
                                          '& .MuiChip-icon': {
                                            color: skill.categoryColor,
                                            width: 14,
                                            height: 14,
                                          },
                                        }}
                                      />
                                      <Chip
                                        label={skill.level}
                                        size="small"
                                        sx={{
                                          height: 24,
                                          fontSize: '0.7rem',
                                          bgcolor: alpha(skill.categoryColor, 0.2),
                                          color: 'white',
                                          fontWeight: 600,
                                          textTransform: 'uppercase',
                                        }}
                                      />
                                    </Stack>
                                  </Box>
                                </Stack>

                                {/* Skill Description */}
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: 'grey.400',
                                    fontSize: '0.85rem',
                                    lineHeight: 1.5,
                                    flex: 1,
                                  }}
                                >
                                  {skill.description}
                                </Typography>
                              </Stack>
                            </Paper>
                          </m.div>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}

                {viewMode === 'list' && (
                  <Paper
                    sx={{
                      background: `
                           radial-gradient(circle at 30% 10%, ${alpha(
                             theme.palette.info.main,
                             0.05
                           )} 0%, transparent 60%),
                           radial-gradient(circle at 70% 90%, ${alpha(
                             theme.palette.warning.main,
                             0.03
                           )} 0%, transparent 60%),
                           linear-gradient(135deg, 
                             ${alpha(theme.palette.grey[900], 0.95)}, 
                             ${alpha(theme.palette.grey[800], 0.9)}
                           )
                         `,
                      border: `1px solid ${alpha(theme.palette.grey[700], 0.3)}`,
                      borderRadius: 3,
                      overflow: 'hidden',
                      backdropFilter: 'blur(20px)',
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: `linear-gradient(90deg, 
                             ${theme.palette.info.main}, 
                             ${theme.palette.warning.main}, 
                             transparent
                           )`,
                        opacity: 0.7,
                      },
                      '&::after': {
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
                               transparent 2px,
                               ${alpha(theme.palette.info.main, 0.02)} 2px,
                               ${alpha(theme.palette.info.main, 0.02)} 4px
                             )
                           `,
                        pointerEvents: 'none',
                      },
                    }}
                  >
                    {filteredSkills.map((skill, index) => (
                      <m.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.4, delay: index * 0.03 },
                        }}
                        viewport={{ once: true }}
                      >
                        <Box
                          sx={{
                            p: 3,
                            borderBottom:
                              index < filteredSkills.length - 1
                                ? `1px solid ${alpha(theme.palette.grey[700], 0.3)}`
                                : 'none',
                            '&:hover': {
                              bgcolor: alpha(skill.categoryColor, 0.05),
                              '& .skill-name': {
                                color: skill.categoryColor,
                              },
                            },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          <Grid container spacing={3} alignItems="center">
                            <Grid xs={12} sm={4} md={3}>
                              <Stack direction="row" spacing={2} alignItems="center">
                                <Box
                                  sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 2.5,
                                    background: `linear-gradient(135deg, 
                                         ${alpha(skill.categoryColor, 0.2)}, 
                                         ${alpha(skill.categoryColor, 0.05)}
                                       )`,
                                    border: `2px solid ${alpha(skill.categoryColor, 0.4)}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative',
                                    '&::before': {
                                      content: '""',
                                      position: 'absolute',
                                      inset: -1,
                                      background: `linear-gradient(45deg, 
                                           ${skill.categoryColor}, 
                                           transparent, 
                                           ${alpha(skill.categoryColor, 0.7)}
                                         )`,
                                      borderRadius: 'inherit',
                                      opacity: 0,
                                      transition: 'opacity 0.3s ease',
                                      zIndex: -1,
                                    },
                                    '&:hover': {
                                      transform: 'scale(1.05) rotate(2deg)',
                                      boxShadow: `0 0 15px ${alpha(skill.categoryColor, 0.4)}`,
                                      '&::before': {
                                        opacity: 0.5,
                                      },
                                    },
                                    transition: 'all 0.3s ease',
                                  }}
                                >
                                  <Iconify
                                    icon={skill.icon}
                                    sx={{
                                      width: 28,
                                      height: 28,
                                      color: skill.categoryColor,
                                      filter: `brightness(1.2) drop-shadow(0 0 6px ${alpha(
                                        skill.categoryColor,
                                        0.3
                                      )})`,
                                      transition: 'transform 0.3s ease',
                                      '&:hover': {
                                        transform: 'rotate(3deg)',
                                      },
                                    }}
                                  />
                                </Box>
                                <Box>
                                  <Typography
                                    className="skill-name"
                                    variant="h6"
                                    sx={{
                                      color: 'white',
                                      fontWeight: 600,
                                      fontSize: '1rem',
                                      mb: 0.25,
                                      transition: 'color 0.3s ease',
                                    }}
                                  >
                                    {skill.name}
                                  </Typography>
                                  <Stack direction="row" spacing={1} alignItems="center">
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        color: alpha(skill.categoryColor, 0.8),
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                      }}
                                    >
                                      {skill.category}
                                    </Typography>
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        color: skill.categoryColor,
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        px: 1,
                                        py: 0.25,
                                        borderRadius: 1,
                                        bgcolor: alpha(skill.categoryColor, 0.15),
                                      }}
                                    >
                                      {skill.level}
                                    </Typography>
                                  </Stack>
                                </Box>
                              </Stack>
                            </Grid>

                            <Grid xs={12} md={9}>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: 'grey.400',
                                  fontSize: '0.8rem',
                                  lineHeight: 1.4,
                                }}
                              >
                                {skill.description}
                              </Typography>
                            </Grid>
                          </Grid>
                        </Box>
                      </m.div>
                    ))}
                  </Paper>
                )}

                {viewMode === 'stats' && (
                  <Box
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      background: `
                           radial-gradient(circle at 20% 30%, ${alpha(
                             theme.palette.primary.main,
                             0.06
                           )} 0%, transparent 50%),
                           radial-gradient(circle at 80% 70%, ${alpha(
                             theme.palette.secondary.main,
                             0.04
                           )} 0%, transparent 50%),
                           radial-gradient(circle at 50% 10%, ${alpha(
                             theme.palette.info.main,
                             0.03
                           )} 0%, transparent 50%),
                           linear-gradient(135deg, 
                             ${alpha(theme.palette.grey[900], 0.4)}, 
                             ${alpha(theme.palette.grey[800], 0.2)}
                           )
                         `,
                      border: `1px solid ${alpha(theme.palette.grey[700], 0.3)}`,
                      backdropFilter: 'blur(15px)',
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: `linear-gradient(90deg, 
                             transparent,
                             ${theme.palette.primary.main}, 
                             ${theme.palette.secondary.main}, 
                             ${theme.palette.info.main},
                             transparent
                           )`,
                        animation: 'shimmer 4s ease-in-out infinite',
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: `
                             repeating-linear-gradient(
                               45deg,
                               transparent,
                               transparent 8px,
                               ${alpha(theme.palette.primary.main, 0.01)} 8px,
                               ${alpha(theme.palette.primary.main, 0.01)} 16px
                             )
                           `,
                        pointerEvents: 'none',
                      },
                    }}
                  >
                    <Grid container spacing={4}>
                      {/* Overall Stats */}
                      <Grid xs={12}>
                        <Paper
                          sx={{
                            p: 4,
                            background: `linear-gradient(135deg, 
                                 ${alpha(theme.palette.grey[900], 0.95)}, 
                                 ${alpha(theme.palette.grey[800], 0.9)}
                               )`,
                            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                            borderRadius: 3,
                            backdropFilter: 'blur(20px)',
                          }}
                        >
                          <Typography
                            variant="h5"
                            sx={{
                              color: 'white',
                              fontWeight: 700,
                              mb: 3,
                              textAlign: 'center',
                            }}
                          >
                            <Iconify icon="material-symbols:analytics" sx={{ mr: 1 }} />
                            Skills Analytics
                          </Typography>

                          <Grid container spacing={3}>
                            {TECH_CATEGORIES.map((category) => {
                              const categorySkills = allSkills.filter(
                                (skill) => skill.category === category.title
                              );
                              const avgLevel =
                                categorySkills.reduce((sum, skill) => sum + skill.levelValue, 0) /
                                categorySkills.length;

                              return (
                                <Grid key={category.title} xs={12} sm={6} md={4}>
                                  <Box
                                    sx={{
                                      p: 3,
                                      borderRadius: 2,
                                      bgcolor: alpha(category.color, 0.1),
                                      border: `1px solid ${alpha(category.color, 0.3)}`,
                                      textAlign: 'center',
                                    }}
                                  >
                                    <Box
                                      sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}
                                    >
                                      <CircularProgress
                                        variant="determinate"
                                        value={avgLevel}
                                        size={80}
                                        thickness={4}
                                        sx={{
                                          color: category.color,
                                          '& .MuiCircularProgress-circle': {
                                            strokeLinecap: 'round',
                                          },
                                        }}
                                      />
                                      <Box
                                        sx={{
                                          top: 0,
                                          left: 0,
                                          bottom: 0,
                                          right: 0,
                                          position: 'absolute',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                        }}
                                      >
                                        <Typography
                                          variant="h6"
                                          sx={{
                                            color: category.color,
                                            fontWeight: 700,
                                            fontSize: '1rem',
                                          }}
                                        >
                                          {Math.round(avgLevel)}%
                                        </Typography>
                                      </Box>
                                    </Box>

                                    <Typography
                                      variant="h6"
                                      sx={{
                                        color: 'white',
                                        fontWeight: 600,
                                        fontSize: '1rem',
                                        mb: 1,
                                      }}
                                    >
                                      {category.title}
                                    </Typography>

                                    <Typography
                                      variant="body2"
                                      sx={{
                                        color: 'grey.400',
                                        fontSize: '0.8rem',
                                      }}
                                    >
                                      {category.skills.length} technologies
                                    </Typography>
                                  </Box>
                                </Grid>
                              );
                            })}
                          </Grid>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Box>
                )}
              </Box>

              {/* Floating Action Buttons */}
              <Box
                sx={{
                  position: 'fixed',
                  bottom: 24,
                  right: 24,
                  zIndex: 1000,
                }}
              >
                <Stack spacing={2}>
                  <Tooltip title="Reset Filters" placement="left">
                    <Fab
                      size="medium"
                      onClick={() => {
                        setSearchQuery('');
                      }}
                      sx={{
                        bgcolor: alpha(theme.palette.warning.main, 0.9),
                        color: 'white',
                        '&:hover': {
                          bgcolor: theme.palette.warning.main,
                          transform: 'scale(1.1)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Iconify icon="material-symbols:refresh" />
                    </Fab>
                  </Tooltip>

                  <Tooltip title="Export Data" placement="left">
                    <Fab
                      size="medium"
                      sx={{
                        bgcolor: alpha(theme.palette.info.main, 0.9),
                        color: 'white',
                        '&:hover': {
                          bgcolor: theme.palette.info.main,
                          transform: 'scale(1.1)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Iconify icon="material-symbols:download" />
                    </Fab>
                  </Tooltip>
                </Stack>
              </Box>
            </m.div>
          </Box>
        </Container>
      </Box>
    </>
  );
}
