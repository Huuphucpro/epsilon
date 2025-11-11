'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Paper from '@mui/material/Paper';
import LinearProgress from '@mui/material/LinearProgress';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

export default function PortfolioProjects() {
  const theme = useTheme();
  const { t } = useLocales();

  // Get projects data from translations
  const PROJECTS = t('portfolio.projects.projects', { returnObjects: true }) as any[];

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
          '@keyframes slide': {
            '0%': { transform: 'translateX(-100%)' },
            '100%': { transform: 'translateX(100vw)' },
          },
        }}
      />
      <Box
        sx={{
          py: { xs: 10, md: 15 },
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
                45deg,
                transparent,
                transparent 2px,
                ${alpha(theme.palette.info.main, 0.03)} 2px,
                ${alpha(theme.palette.info.main, 0.03)} 4px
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
              content: '"001100110011001100110011"',
              position: 'absolute',
              top: 0,
              color: alpha(theme.palette.info.main, 0.1),
              fontSize: '0.8rem',
              fontFamily: 'monospace',
              animation: 'matrix 30s linear infinite',
            },
            '&::before': {
              left: '8%',
              animationDelay: '0s',
            },
            '&::after': {
              right: '8%',
              animationDelay: '15s',
            },
          }}
        />

        <Container id="projects" component={MotionViewport}>
          {/* Enhanced Header */}
          <Stack spacing={4} sx={{ textAlign: 'center', mb: { xs: 8, md: 12 } }}>
            <m.div variants={varFade().inDown}>
              <Box
                sx={{
                  p: 2,
                  mb: 3,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.grey[900], 0.8),
                  border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                  backdropFilter: 'blur(20px)',
                  display: 'inline-block',
                  boxShadow: `0 8px 32px ${alpha(theme.palette.info.main, 0.1)}`,
                }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    color: theme.palette.info.main,
                    fontFamily: 'monospace',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  <Iconify icon="material-symbols:terminal" sx={{ mr: 1 }} />
                  ls -la projects/
                </Typography>
              </Box>
            </m.div>

            <m.div variants={varFade().inDown}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: 'monospace',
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
                  mb: 3,
                }}
              >
                &lt;{t('portfolio.projects.title')} /&gt;
              </Typography>
            </m.div>

            <m.div variants={varFade().inDown}>
              <Box
                sx={{
                  maxWidth: 800,
                  mx: 'auto',
                  p: 4,
                  borderRadius: 3,
                  background: `linear-gradient(135deg, 
                    ${alpha(theme.palette.grey[900], 0.8)}, 
                    ${alpha(theme.palette.grey[800], 0.6)}
                  )`,
                  border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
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
                    fontFamily: 'monospace',
                    fontSize: { xs: '1.2rem', md: '1.5rem' },
                    textAlign: 'center',
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      color: theme.palette.info.main,
                      fontWeight: 700,
                      textShadow: `0 0 10px ${alpha(theme.palette.info.main, 0.5)}`,
                    }}
                  >
                    {'\u002F\u002F'}
                  </Box>{' '}
                  {t('portfolio.projects.description')}
                </Typography>
              </Box>
            </m.div>
          </Stack>

          <Grid container spacing={4}>
            {PROJECTS.map((project, index) => (
              <Grid key={project.id} xs={12} md={6}>
                <m.div variants={varFade().inUp} transition={{ delay: index * 0.1 }}>
                  <Paper
                    sx={{
                      minHeight: 850,
                      borderRadius: 3,
                      overflow: 'hidden',
                      position: 'relative',
                      background: `
                        linear-gradient(135deg, 
                          ${alpha(theme.palette.grey[900], 0.95)}, 
                          ${alpha(theme.palette.grey[800], 0.85)}
                        )
                      `,
                      border: `1px solid ${alpha(project.color, 0.3)}`,
                      backdropFilter: 'blur(30px)',
                      boxShadow: `
                        0 25px 50px ${alpha(theme.palette.common.black, 0.4)},
                        0 0 0 1px ${alpha(project.color, 0.1)},
                        inset 0 1px 0 ${alpha(theme.palette.common.white, 0.1)}
                      `,
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `
                          radial-gradient(circle at 30% 30%, ${alpha(
                            project.color,
                            0.1
                          )} 0%, transparent 50%),
                          linear-gradient(135deg, transparent 0%, ${alpha(
                            project.color,
                            0.05
                          )} 100%)
                        `,
                        pointerEvents: 'none',
                      },
                      '&:hover': {
                        borderColor: project.color,
                        boxShadow: `
                          0 30px 60px ${alpha(project.color, 0.3)},
                          0 0 0 1px ${alpha(project.color, 0.4)},
                          inset 0 1px 0 ${alpha(theme.palette.common.white, 0.2)}
                        `,
                        transform: 'translateY(-12px)',
                        '& .project-image': {
                          transform: 'scale(1.05)',
                        },
                        '& .project-overlay': {
                          opacity: 1,
                        },
                        '& .status-badge': {
                          transform: 'scale(1.1)',
                          boxShadow: `0 0 20px ${alpha(project.color, 0.6)}`,
                        },
                      },
                      transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  >
                    {/* Enhanced Status Badge */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 20,
                        right: 20,
                        zIndex: 10,
                      }}
                    >
                      <Box
                        className="status-badge"
                        sx={{
                          px: 3,
                          py: 1,
                          borderRadius: 2,
                          bgcolor: alpha(project.color, 0.2),
                          border: `2px solid ${alpha(project.color, 0.5)}`,
                          backdropFilter: 'blur(10px)',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        <Typography
                          sx={{
                            color: project.color,
                            fontFamily: 'monospace',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            textShadow: `0 0 8px ${alpha(project.color, 0.3)}`,
                          }}
                        >
                          {project.status}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Project Image */}
                    <Box
                      sx={{
                        position: 'relative',
                        height: 200,
                        overflow: 'hidden',
                        bgcolor: alpha(theme.palette.grey[800], 0.5),
                      }}
                    >
                      <Box
                        className="project-image"
                        sx={{
                          width: '100%',
                          height: '100%',
                          background: `linear-gradient(135deg, ${alpha(
                            project.color,
                            0.1
                          )}, ${alpha(project.color, 0.3)})`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'transform 0.3s ease',
                        }}
                      >
                        <Stack alignItems="center" spacing={2}>
                          <Iconify
                            icon="material-symbols:code"
                            sx={{
                              width: 60,
                              height: 60,
                              color: project.color,
                              animation: 'float 3s ease-in-out infinite',
                            }}
                          />
                          <Typography
                            variant="h6"
                            sx={{
                              color: 'white',
                              fontFamily: 'monospace',
                              textAlign: 'center',
                            }}
                          >
                            {project.title.split(' - ')[0]}
                          </Typography>
                        </Stack>
                      </Box>

                      {/* Overlay */}
                      <Box
                        className="project-overlay"
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          bgcolor: alpha(theme.palette.grey[900], 0.8),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          opacity: 0,
                          transition: 'opacity 0.3s ease',
                        }}
                      >
                        <Stack spacing={2} alignItems="center">
                          <Stack direction="row" spacing={1}>
                            {project.technologies.slice(0, 3).map((tech: string) => (
                              <Chip
                                key={tech}
                                label={tech}
                                size="small"
                                sx={{
                                  bgcolor: alpha(project.color, 0.2),
                                  color: project.color,
                                  fontFamily: 'monospace',
                                  fontSize: '0.7rem',
                                }}
                              />
                            ))}
                            {project.technologies.length > 3 && (
                              <Chip
                                label={`+${project.technologies.length - 3}`}
                                size="small"
                                sx={{
                                  bgcolor: alpha(theme.palette.grey[700], 0.5),
                                  color: 'white',
                                  fontFamily: 'monospace',
                                  fontSize: '0.7rem',
                                }}
                              />
                            )}
                          </Stack>
                        </Stack>
                      </Box>
                    </Box>

                    {/* Enhanced Project Content */}
                    <Box sx={{ p: 4 }}>
                      {/* Enhanced Terminal Header */}
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{
                          mb: 3,
                          p: 2,
                          mx: -2,
                          mt: -2,
                          background: `linear-gradient(90deg, 
                            ${alpha(theme.palette.grey[800], 0.8)}, 
                            ${alpha(theme.palette.grey[700], 0.6)}
                          )`,
                          borderBottom: `1px solid ${alpha(project.color, 0.2)}`,
                        }}
                      >
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: '#ff5f57',
                            boxShadow: '0 0 8px #ff5f57',
                            animation: 'pulse 2s infinite',
                          }}
                        />
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: '#ffbd2e',
                            boxShadow: '0 0 8px #ffbd2e',
                            animation: 'pulse 2s infinite',
                            animationDelay: '0.5s',
                          }}
                        />
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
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
                            ml: 2,
                            color: project.color,
                            fontFamily: 'monospace',
                            fontWeight: 600,
                            textShadow: `0 0 5px ${alpha(project.color, 0.5)}`,
                          }}
                        >
                          {project.title.toLowerCase().replace(/\s+/g, '-')}.md
                        </Typography>
                      </Stack>

                      {/* Enhanced Project Title */}
                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 800,
                          mb: 3,
                          color: 'white',
                          fontFamily: 'monospace',
                          fontSize: { xs: '1.3rem', md: '1.5rem' },
                          lineHeight: 1.3,
                          textShadow: `0 0 20px ${alpha(project.color, 0.3)}`,
                        }}
                      >
                        {project.title}
                      </Typography>

                      {/* Company & Role */}
                      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                        <Chip
                          icon={<Iconify icon="material-symbols:business-center" width={16} />}
                          label={project.company}
                          size="small"
                          sx={{
                            bgcolor: alpha(theme.palette.secondary.main, 0.1),
                            color: theme.palette.secondary.main,
                            fontFamily: 'monospace',
                            fontSize: '0.75rem',
                          }}
                        />
                        <Chip
                          icon={<Iconify icon="material-symbols:person" width={16} />}
                          label={project.role}
                          size="small"
                          sx={{
                            bgcolor: alpha(project.color, 0.1),
                            color: project.color,
                            fontFamily: 'monospace',
                            fontSize: '0.75rem',
                          }}
                        />
                      </Stack>

                      {/* Description */}
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'grey.300',
                          mb: 3,
                          lineHeight: 1.6,
                          fontFamily: 'monospace',
                          fontSize: '0.9rem',
                        }}
                      >
                        {project.description}
                      </Typography>

                      {/* Enhanced Technologies */}
                      <Box sx={{ mb: 4 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'white',
                            fontWeight: 700,
                            mb: 2,
                            fontFamily: 'monospace',
                            textShadow: `0 0 10px ${alpha(project.color, 0.3)}`,
                          }}
                        >
                          <Iconify 
                            icon="material-symbols:settings" 
                            sx={{ 
                              mr: 1, 
                              width: 18,
                              color: project.color,
                              filter: `drop-shadow(0 0 8px ${alpha(project.color, 0.3)})`,
                            }} 
                          />
                          Tech Stack:
                        </Typography>
                        <Stack direction="row" flexWrap="wrap" spacing={1.5}>
                          {project.technologies.map((tech: string) => (
                            <Box
                              key={tech}
                              sx={{
                                px: 2,
                                py: 1,
                                borderRadius: 1.5,
                                background: `linear-gradient(135deg, 
                                  ${alpha(project.color, 0.15)}, 
                                  ${alpha(project.color, 0.05)}
                                )`,
                                border: `1px solid ${alpha(project.color, 0.3)}`,
                                backdropFilter: 'blur(10px)',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  borderColor: project.color,
                                  background: `linear-gradient(135deg, 
                                    ${alpha(project.color, 0.25)}, 
                                    ${alpha(project.color, 0.1)}
                                  )`,
                                  transform: 'translateY(-2px) scale(1.05)',
                                  boxShadow: `0 8px 20px ${alpha(project.color, 0.3)}`,
                                },
                              }}
                            >
                              <Typography
                                sx={{
                                  color: project.color,
                                  fontFamily: 'monospace',
                                  fontSize: '0.75rem',
                                  fontWeight: 600,
                                  textShadow: `0 0 5px ${alpha(project.color, 0.3)}`,
                                }}
                              >
                                {tech}
                              </Typography>
                            </Box>
                          ))}
                        </Stack>
                      </Box>

                      {/* Stats */}
                      <Box sx={{ mb: 3 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'white',
                            fontWeight: 600,
                            mb: 1.5,
                            fontFamily: 'monospace',
                          }}
                        >
                          <Iconify icon="material-symbols:analytics" sx={{ mr: 1, width: 16 }} />
                          Metrics:
                        </Typography>
                        <Grid container spacing={1}>
                          {Object.entries(project.stats).map(([key, value]) => (
                            <Grid key={key} xs={4}>
                              <Paper
                                sx={{
                                  p: 1.5,
                                  textAlign: 'center',
                                  bgcolor: alpha(theme.palette.grey[800], 0.5),
                                  border: `1px solid ${alpha(project.color, 0.3)}`,
                                  borderRadius: 1,
                                }}
                              >
                                <Typography
                                  variant="h6"
                                  sx={{
                                    color: project.color,
                                    fontWeight: 700,
                                    fontSize: '1rem',
                                    fontFamily: 'monospace',
                                  }}
                                >
                                  {value as string}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  sx={{
                                    color: 'grey.400',
                                    fontFamily: 'monospace',
                                    fontSize: '0.65rem',
                                    textTransform: 'capitalize',
                                  }}
                                >
                                  {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                                </Typography>
                              </Paper>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>

                      {/* Enhanced Actions */}
                      <Stack direction="row" spacing={2} sx={{ mt: 'auto' }}>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Iconify icon="material-symbols:info" />}
                          sx={{
                            borderColor: alpha(project.color, 0.5),
                            color: project.color,
                            fontFamily: 'monospace',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            px: 3,
                            py: 1,
                            borderRadius: 2,
                            backgroundColor: alpha(project.color, 0.05),
                            backdropFilter: 'blur(10px)',
                            '&:hover': {
                              borderColor: project.color,
                              bgcolor: alpha(project.color, 0.15),
                              color: 'white',
                              transform: 'translateY(-2px) scale(1.05)',
                              boxShadow: `0 8px 20px ${alpha(project.color, 0.3)}`,
                            },
                            transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                          }}
                        >
                          Details
                        </Button>
                        {project.link && (
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<Iconify icon="material-symbols:open-in-new" />}
                            sx={{
                              bgcolor: project.color,
                              color: 'white',
                              fontFamily: 'monospace',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              px: 3,
                              py: 1,
                              borderRadius: 2,
                              border: `2px solid ${project.color}`,
                              boxShadow: `0 4px 16px ${alpha(project.color, 0.3)}`,
                              position: 'relative',
                              overflow: 'hidden',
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
                                bgcolor: alpha(project.color, 0.8),
                                transform: 'translateY(-2px) scale(1.05)',
                                boxShadow: `0 8px 25px ${alpha(project.color, 0.5)}`,
                                '&::before': {
                                  left: '100%',
                                },
                              },
                              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                            }}
                            href={project.link}
                            target="_blank"
                          >
                            Demo
                          </Button>
                        )}
                      </Stack>
                    </Box>

                    {/* Progress Bar */}
                    <LinearProgress
                      variant="determinate"
                      value={project.status === 'Completed' ? 100 : 75}
                      sx={{
                        height: 3,
                        bgcolor: alpha(theme.palette.grey[700], 0.3),
                        '& .MuiLinearProgress-bar': {
                          bgcolor: project.color,
                        },
                      }}
                    />
                  </Paper>
                </m.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
}
