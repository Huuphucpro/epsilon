'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Unstable_Grid2';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
// components
import NavHeader from 'src/components/nav-header/nav-header';
import { SettingsDrawer } from 'src/components/settings';
import SettingsButton from 'src/components/settings/settings-button';
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

export default function AboutView() {
  const theme = useTheme();
  const { t } = useLocales();

  const TEAM_MEMBERS = [
    {
      name: t('about.team.ceo.name'),
      role: t('about.team.ceo.role'),
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      experience: t('about.team.ceo.experience'),
      skills: [t('about.team.ceo.skill1'), t('about.team.ceo.skill2'), t('about.team.ceo.skill3')],
    },
    {
      name: t('about.team.cto.name'),
      role: t('about.team.cto.role'),
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      experience: t('about.team.cto.experience'),
      skills: [t('about.team.cto.skill1'), t('about.team.cto.skill2'), t('about.team.cto.skill3')],
    },
    {
      name: t('about.team.lead.name'),
      role: t('about.team.lead.role'),
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      experience: t('about.team.lead.experience'),
      skills: [
        t('about.team.lead.skill1'),
        t('about.team.lead.skill2'),
        t('about.team.lead.skill3'),
      ],
    },
    {
      name: t('about.team.designer.name'),
      role: t('about.team.designer.role'),
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      experience: t('about.team.designer.experience'),
      skills: [
        t('about.team.designer.skill1'),
        t('about.team.designer.skill2'),
        t('about.team.designer.skill3'),
      ],
    },
  ];

  const MILESTONES = [
    {
      year: '2016',
      title: t('about.milestones.2016.title'),
      description: t('about.milestones.2016.description'),
      icon: 'eva:star-outline',
      color: '#00A76F',
    },
    {
      year: '2018',
      title: t('about.milestones.2018.title'),
      description: t('about.milestones.2018.description'),
      icon: 'eva:people-outline',
      color: '#1877F2',
    },
    {
      year: '2020',
      title: t('about.milestones.2020.title'),
      description: t('about.milestones.2020.description'),
      icon: 'eva:cloud-upload-outline',
      color: '#FF9800',
    },
    {
      year: '2022',
      title: t('about.milestones.2022.title'),
      description: t('about.milestones.2022.description'),
      icon: 'eva:globe-outline',
      color: '#8E33FF',
    },
    {
      year: '2024',
      title: t('about.milestones.2024.title'),
      description: t('about.milestones.2024.description'),
      icon: 'eva:trophy-outline',
      color: '#FF5630',
    },
  ];

  const VALUES = [
    {
      title: t('about.values.innovation.title'),
      description: t('about.values.innovation.description'),
      icon: 'eva:flash-outline',
      color: '#00A76F',
    },
    {
      title: t('about.values.quality.title'),
      description: t('about.values.quality.description'),
      icon: 'eva:award-outline',
      color: '#1877F2',
    },
    {
      title: t('about.values.collaboration.title'),
      description: t('about.values.collaboration.description'),
      icon: 'eva:people-outline',
      color: '#FF9800',
    },
    {
      title: t('about.values.customer.title'),
      description: t('about.values.customer.description'),
      icon: 'eva:heart-outline',
      color: '#8E33FF',
    },
  ];

  // ----------------------------------------------------------------------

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
              {t('about.heroTitle')}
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
              {t('about.heroDescription')}
            </Typography>
          </m.div>
        </Stack>
      </Container>
    </Box>
  );

  const renderTimeline = (
    <Container component={MotionViewport} sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={5} sx={{ textAlign: 'center', mb: 10 }}>
        <m.div variants={varFade().inUp}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2rem', md: '3rem' },
              color: 'text.primary',
            }}
          >
            {t('about.timelineTitle')}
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
              lineHeight: 1.8,
            }}
          >
            Những cột mốc quan trọng trong quá trình xây dựng và phát triển Epsilon
          </Typography>
        </m.div>
      </Stack>

      <Timeline position="alternate">
        {MILESTONES.map((milestone, index) => (
          <TimelineItem key={milestone.year}>
            <TimelineOppositeContent sx={{ m: 'auto 0' }} variant="body2" color="text.secondary">
              <Typography variant="h6" sx={{ fontWeight: 700, color: milestone.color }}>
                {milestone.year}
              </Typography>
            </TimelineOppositeContent>

            <TimelineSeparator>
              <TimelineDot sx={{ backgroundColor: milestone.color, p: 1 }}>
                <Iconify icon={milestone.icon} sx={{ color: 'white' }} />
              </TimelineDot>
              {index < MILESTONES.length - 1 && <TimelineConnector />}
            </TimelineSeparator>

            <TimelineContent sx={{ py: '12px', px: 2 }}>
              <m.div variants={varFade().inUp}>
                <Card
                  sx={{
                    p: 3,
                    boxShadow: `0 8px 32px ${alpha(milestone.color, 0.12)}`,
                    border: `1px solid ${alpha(milestone.color, 0.2)}`,
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {milestone.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                    {milestone.description}
                  </Typography>
                </Card>
              </m.div>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Container>
  );

  const renderValues = (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: alpha(theme.palette.grey[100], 0.4),
      }}
    >
      <Container component={MotionViewport}>
        <Stack spacing={5} sx={{ textAlign: 'center', mb: 10 }}>
          <m.div variants={varFade().inUp}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2rem', md: '3rem' },
                color: 'text.primary',
              }}
            >
              {t('about.valuesTitle')}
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
                lineHeight: 1.8,
              }}
            >
              Những giá trị định hướng mọi hoạt động và quyết định của chúng tôi
            </Typography>
          </m.div>
        </Stack>

        <Grid container spacing={4}>
          {VALUES.map((value) => (
            <Grid key={value.title} xs={12} sm={6} md={3}>
              <m.div
                variants={varFade().inUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  sx={{
                    p: 4,
                    height: '100%',
                    textAlign: 'center',
                    border: `1px solid ${alpha(value.color, 0.2)}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: `0 24px 48px ${alpha(value.color, 0.12)}`,
                      '& .value-icon': {
                        backgroundColor: value.color,
                        color: 'white',
                        transform: 'scale(1.1)',
                      },
                    },
                    '& .value-icon': {
                      color: value.color,
                      transition: 'all 0.3s ease',
                    },
                  }}
                >
                  <Stack spacing={3}>
                    <Box
                      className="value-icon"
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: '16px',
                        backgroundColor: alpha(value.color, 0.08),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <Iconify icon={value.icon} width={28} />
                    </Box>

                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {value.title}
                    </Typography>

                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                      {value.description}
                    </Typography>
                  </Stack>
                </Card>
              </m.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );

  const renderTeam = (
    <Container component={MotionViewport} sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={5} sx={{ textAlign: 'center', mb: 10 }}>
        <m.div variants={varFade().inUp}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2rem', md: '3rem' },
              color: 'text.primary',
            }}
          >
            {t('about.teamTitle')}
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
              lineHeight: 1.8,
            }}
          >
            Những con người tài năng đã xây dựng và dẫn dắt Epsilon đến thành công như ngày hôm nay
          </Typography>
        </m.div>
      </Stack>

      <Grid container spacing={4}>
        {TEAM_MEMBERS.map((member, index) => (
          <Grid key={member.name} xs={12} sm={6} md={3}>
            <m.div variants={varFade().inUp} whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
              <Card
                sx={{
                  p: 4,
                  height: '100%',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: `0 24px 48px ${alpha(theme.palette.grey[900], 0.12)}`,
                  },
                }}
              >
                <Stack spacing={3}>
                  <Avatar
                    src={member.avatar}
                    sx={{
                      width: 80,
                      height: 80,
                      mx: 'auto',
                      border: `3px solid ${theme.palette.primary.main}`,
                    }}
                  />

                  <Stack spacing={1}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {member.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                      {member.role}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {member.experience}
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center">
                    {member.skills.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        size="small"
                        variant="outlined"
                        sx={{
                          borderColor: alpha(theme.palette.primary.main, 0.5),
                          color: 'text.secondary',
                          fontSize: '0.75rem',
                        }}
                      />
                    ))}
                  </Stack>
                </Stack>
              </Card>
            </m.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );

  return (
    <Box>
      <NavHeader />

      {renderHero}

      {renderTimeline}

      {renderValues}

      {renderTeam}

      <SettingsButton />
      <SettingsDrawer />
    </Box>
  );
}
