'use client';

import { m } from 'framer-motion';
import { Container, Typography, Stack, Card, Grid, Box, Chip } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

const SKILLS = {
  Frontend: [
    { name: 'ReactJS', level: 'Expert', color: '#61DAFB' },
    { name: 'Angular', level: 'Expert', color: '#DD0031' },
    { name: 'AngularJS', level: 'Expert', color: '#E23237' },
    { name: 'HTML5', level: 'Expert', color: '#E34F26' },
    { name: 'CSS3', level: 'Expert', color: '#1572B6' },
    { name: 'JavaScript', level: 'Expert', color: '#F7DF1E' },
    { name: 'TypeScript', level: 'Advanced', color: '#3178C6' },
    { name: 'Bootstrap', level: 'Advanced', color: '#7952B3' },
    { name: 'Tailwind CSS', level: 'Advanced', color: '#06B6D4' },
  ],
  Backend: [
    { name: '.NET', level: 'Advanced', color: '#512BD4' },
    { name: 'Java', level: 'Advanced', color: '#ED8B00' },
  ],
  Database: [
    { name: 'SQL Server', level: 'Expert', color: '#CC2927' },
    { name: 'MySQL', level: 'Advanced', color: '#4479A1' },
    { name: 'MongoDB', level: 'Advanced', color: '#47A248' },
  ],
  Cloud: [
    { name: 'Azure Services', level: 'Advanced', color: '#0078D4' },
    { name: 'Git', level: 'Expert', color: '#F05032' },
    { name: 'Firebase', level: 'Advanced', color: '#FFCA28' },
    { name: 'Elasticsearch', level: 'Advanced', color: '#005571' },
  ],
  Testing: [{ name: 'Selenium', level: 'Expert', color: '#43B02A' }],
  Other: [
    { name: 'Jasper Reports', level: 'Advanced', color: '#9C27B0' },
    { name: 'VPMS', level: 'Advanced', color: '#FF5722' },
    { name: 'Image Editor', level: 'Advanced', color: '#607D8B' },
  ],
  Languages: [
    { name: 'English (TOEIC 815)', level: 'Advanced', color: '#4F46E5' },
    { name: 'Vietnamese (Native)', level: 'Expert', color: '#DC2626' },
  ],
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Frontend':
      return 'eva:monitor-fill';
    case 'Backend':
      return 'eva:server-fill';
    case 'Database':
      return 'eva:database-fill';
    case 'Cloud':
      return 'eva:cloud-fill';
    case 'Testing':
      return 'eva:checkmark-circle-fill';
    case 'Languages':
      return 'eva:globe-fill';
    default:
      return 'eva:options-2-fill';
  }
};

const getLevelColor = (level: string, theme: any) => {
  switch (level) {
    case 'Expert':
      return theme.palette.success.main;
    case 'Advanced':
      return theme.palette.info.main;
    case 'Intermediate':
      return theme.palette.warning.main;
    case 'Beginner':
      return theme.palette.error.main;
    default:
      return theme.palette.grey[500];
  }
};

export default function HomeSkills() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(135deg, 
          ${alpha(theme.palette.primary.main, 0.02)} 0%, 
          ${alpha(theme.palette.background.default, 1)} 25%,
          ${alpha(theme.palette.secondary.main, 0.02)} 50%,
          ${alpha(theme.palette.background.default, 1)} 75%,
          ${alpha(theme.palette.primary.main, 0.03)} 100%)`,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at 30% 20%, ${alpha(
            theme.palette.primary.main,
            0.05
          )} 0%, transparent 50%),
                      radial-gradient(circle at 70% 80%, ${alpha(
                        theme.palette.secondary.main,
                        0.04
                      )} 0%, transparent 50%)`,
          pointerEvents: 'none',
          zIndex: 0,
        },
      }}
    >
      <Container sx={{ position: 'relative', zIndex: 1 }}>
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
              Technical Skills
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Typography
              variant="h5"
              sx={{ color: 'text.secondary', fontWeight: 400, lineHeight: 1.6 }}
            >
              A comprehensive arsenal of modern technologies and tools mastered through 7+ years of
              hands-on experience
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
                label="🚀 7+ Years Experience"
                sx={{
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
              <Chip
                label="⚡ 20+ Technologies"
                sx={{
                  bgcolor: alpha(theme.palette.success.main, 0.08),
                  color: 'success.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
              <Chip
                label="🎯 Full-Stack Ready"
                sx={{
                  bgcolor: alpha(theme.palette.info.main, 0.08),
                  color: 'info.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            </Stack>
          </m.div>
        </Stack>

        <Grid container spacing={4}>
          {Object.entries(SKILLS).map(([category, skills], categoryIndex) => (
            <Grid key={category} item xs={12} md={6} lg={4}>
              <m.div variants={varFade().inUp} transition={{ delay: categoryIndex * 0.1 }}>
                <Card
                  sx={{
                    p: 0,
                    height: '100%',
                    borderRadius: 4,
                    border: `1px solid ${alpha(theme.palette.grey[300], 0.1)}`,
                    background: `linear-gradient(145deg, 
                      ${alpha(theme.palette.background.paper, 0.8)} 0%, 
                      ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
                    backdropFilter: 'blur(20px)',
                    overflow: 'hidden',
                    position: 'relative',
                    '&:hover': {
                      transform: 'translateY(-8px) scale(1.02)',
                      boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                      '& .category-header': {
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      },
                      '& .category-icon': {
                        transform: 'scale(1.1) rotate(5deg)',
                      },
                      '& .skill-item': {
                        transform: 'translateX(4px)',
                      },
                    },
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 4,
                      background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    },
                  }}
                >
                  <Box
                    className="category-header"
                    sx={{
                      p: 3,
                      background: alpha(theme.palette.primary.main, 0.04),
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Box
                        className="category-icon"
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: '16px',
                          background: `linear-gradient(135deg, ${alpha(
                            theme.palette.primary.main,
                            0.1
                          )} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.3s ease',
                          border: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                        }}
                      >
                        <Iconify
                          icon={getCategoryIcon(category)}
                          sx={{
                            color: 'primary.main',
                            width: 28,
                            height: 28,
                          }}
                        />
                      </Box>
                      <Box>
                        <Typography
                          variant="h5"
                          sx={{
                            fontWeight: 700,
                            background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.primary.main} 100%)`,
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}
                        >
                          {category}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: 'text.secondary', fontWeight: 500 }}
                        >
                          {skills.length} Technologies
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>

                  <Box sx={{ p: 3 }}>
                    <Stack spacing={2}>
                      {skills.map((skill, skillIndex) => (
                        <m.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                        >
                          <Stack
                            className="skill-item"
                            direction="row"
                            alignItems="center"
                            justifyContent="space-between"
                            sx={{
                              p: 2,
                              borderRadius: 3,
                              background: `linear-gradient(135deg, 
                                ${alpha(theme.palette.background.paper, 0.5)} 0%, 
                                ${alpha(theme.palette.grey[50], 0.5)} 100%)`,
                              border: `1px solid ${alpha(theme.palette.grey[300], 0.1)}`,
                              position: 'relative',
                              overflow: 'hidden',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                background: `linear-gradient(135deg, 
                                  ${alpha(skill.color, 0.05)} 0%, 
                                  ${alpha(skill.color, 0.02)} 100%)`,
                                border: `1px solid ${alpha(skill.color, 0.2)}`,
                                '& .skill-dot': {
                                  transform: 'scale(1.5)',
                                  boxShadow: `0 0 20px ${alpha(skill.color, 0.4)}`,
                                },
                                '& .level-chip': {
                                  transform: 'scale(1.05)',
                                },
                              },
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: 3,
                                height: '100%',
                                background: skill.color,
                                opacity: 0.6,
                              },
                            }}
                          >
                            <Stack direction="row" alignItems="center" spacing={2}>
                              <Box
                                className="skill-dot"
                                sx={{
                                  width: 12,
                                  height: 12,
                                  borderRadius: '50%',
                                  bgcolor: skill.color,
                                  transition: 'all 0.3s ease',
                                  boxShadow: `0 0 0 3px ${alpha(skill.color, 0.2)}`,
                                }}
                              />
                              <Typography
                                variant="body1"
                                sx={{
                                  fontWeight: 600,
                                  color: 'text.primary',
                                }}
                              >
                                {skill.name}
                              </Typography>
                            </Stack>

                            <Chip
                              className="level-chip"
                              label={skill.level}
                              size="small"
                              sx={{
                                bgcolor: alpha(getLevelColor(skill.level, theme), 0.1),
                                color: getLevelColor(skill.level, theme),
                                fontWeight: 600,
                                fontSize: '0.75rem',
                                height: 24,
                                borderRadius: 2,
                                transition: 'all 0.3s ease',
                                border: `1px solid ${alpha(
                                  getLevelColor(skill.level, theme),
                                  0.2
                                )}`,
                              }}
                            />
                          </Stack>
                        </m.div>
                      ))}
                    </Stack>
                  </Box>
                </Card>
              </m.div>
            </Grid>
          ))}

          {/* Language Skills Card */}
          <Grid item xs={12} md={6} lg={4}>
            <m.div variants={varFade().inUp} transition={{ delay: 0.6 }}>
              <Card
                sx={{
                  p: 0,
                  height: '100%',
                  borderRadius: 4,
                  border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                  background: `linear-gradient(145deg, 
                    ${alpha(theme.palette.info.main, 0.03)} 0%, 
                    ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
                  backdropFilter: 'blur(20px)',
                  overflow: 'hidden',
                  position: 'relative',
                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    boxShadow: `0 20px 40px ${alpha(theme.palette.info.main, 0.15)}`,
                    '& .language-header': {
                      background: `linear-gradient(135deg, ${theme.palette.info.main} 0%, ${theme.palette.success.main} 100%)`,
                    },
                    '& .language-icon': {
                      transform: 'scale(1.1) rotate(-5deg)',
                    },
                  },
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: `linear-gradient(90deg, ${theme.palette.info.main} 0%, ${theme.palette.success.main} 100%)`,
                  },
                }}
              >
                <Box
                  className="language-header"
                  sx={{
                    p: 3,
                    background: alpha(theme.palette.info.main, 0.04),
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box
                      className="language-icon"
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: '16px',
                        background: `linear-gradient(135deg, ${alpha(
                          theme.palette.info.main,
                          0.1
                        )} 0%, ${alpha(theme.palette.success.main, 0.1)} 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        border: `2px solid ${alpha(theme.palette.info.main, 0.1)}`,
                      }}
                    >
                      <Iconify
                        icon="eva:globe-fill"
                        sx={{
                          color: 'info.main',
                          width: 28,
                          height: 28,
                        }}
                      />
                    </Box>
                    <Box>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          background: `linear-gradient(135deg, ${theme.palette.text.primary} 0%, ${theme.palette.info.main} 100%)`,
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        Languages
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: 'text.secondary', fontWeight: 500 }}
                      >
                        Communication Skills
                      </Typography>
                    </Box>
                  </Stack>
                </Box>

                <Box sx={{ p: 3 }}>
                  <Stack spacing={3}>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        background: `linear-gradient(135deg, 
                          ${alpha(theme.palette.success.main, 0.05)} 0%, 
                          ${alpha(theme.palette.success.main, 0.02)} 100%)`,
                        border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                        position: 'relative',
                        '&::before': {
                          content: '"🇺🇸"',
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          fontSize: '1.5rem',
                        },
                      }}
                    >
                      <Stack spacing={2}>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: 'success.main' }}>
                          English
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Chip
                            label="TOEIC 815"
                            size="small"
                            sx={{
                              bgcolor: alpha(theme.palette.success.main, 0.1),
                              color: 'success.main',
                              fontWeight: 600,
                              borderRadius: 2,
                            }}
                          />
                          <Chip
                            label="Professional"
                            size="small"
                            sx={{
                              bgcolor: alpha(theme.palette.info.main, 0.1),
                              color: 'info.main',
                              fontWeight: 600,
                              borderRadius: 2,
                            }}
                          />
                        </Stack>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Advanced proficiency in technical communication and client collaboration
                        </Typography>
                      </Stack>
                    </Box>

                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        background: `linear-gradient(135deg, 
                          ${alpha(theme.palette.error.main, 0.05)} 0%, 
                          ${alpha(theme.palette.error.main, 0.02)} 100%)`,
                        border: `1px solid ${alpha(theme.palette.error.main, 0.1)}`,
                        position: 'relative',
                        '&::before': {
                          content: '"🇻🇳"',
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          fontSize: '1.5rem',
                        },
                      }}
                    >
                      <Stack spacing={2}>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: 'error.main' }}>
                          Vietnamese
                        </Typography>
                        <Chip
                          label="Native Speaker"
                          size="small"
                          sx={{
                            bgcolor: alpha(theme.palette.error.main, 0.1),
                            color: 'error.main',
                            fontWeight: 600,
                            borderRadius: 2,
                            alignSelf: 'flex-start',
                          }}
                        />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Fluent in business communication and technical documentation
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>
                </Box>
              </Card>
            </m.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
