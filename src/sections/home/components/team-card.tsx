'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
// components
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

interface TeamCardProps {
  name: string;
  role: string;
  avatar: string;
  skills: string[];
  experience: string;
  bio?: string;
  social?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    email?: string;
  };
  achievements?: string[];
}

export default function TeamCard({
  name,
  role,
  avatar,
  skills,
  experience,
  bio,
  social,
  achievements = [],
}: TeamCardProps) {
  const theme = useTheme();

  return (
    <m.div variants={varFade().inUp}>
      <Card
        sx={{
          p: 3,
          textAlign: 'center',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          '&:hover': {
            boxShadow: theme.customShadows.z24,
            transform: 'translateY(-8px)',
            transition: 'all 0.3s ease',
            '& .avatar': {
              transform: 'scale(1.05)',
              transition: 'transform 0.3s ease',
            },
            '& .social-links': {
              opacity: 1,
              transform: 'translateY(0)',
              transition: 'all 0.3s ease',
            },
          },
        }}
      >
        {/* Background Pattern */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 80,
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.1
            )} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
            zIndex: 0,
          }}
        />

        {/* Avatar */}
        <Box sx={{ position: 'relative', zIndex: 1, mb: 2 }}>
          <Avatar
            className="avatar"
            src={avatar}
            sx={{
              width: 80,
              height: 80,
              mx: 'auto',
              border: `3px solid ${theme.palette.primary.main}`,
              boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
            }}
          />

          {/* Experience Badge */}
          <Chip
            label={experience}
            size="small"
            sx={{
              position: 'absolute',
              bottom: -8,
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: theme.palette.primary.main,
              color: 'white',
              fontWeight: 600,
              fontSize: '0.75rem',
            }}
          />
        </Box>

        {/* Name & Role */}
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, position: 'relative', zIndex: 1 }}>
          {name}
        </Typography>

        <Typography variant="body2" sx={{ color: 'primary.main', mb: 2, fontWeight: 600 }}>
          {role}
        </Typography>

        {/* Bio */}
        {bio && (
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              mb: 3,
              lineHeight: 1.5,
              flex: 1,
            }}
          >
            {bio}
          </Typography>
        )}

        {/* Skills */}
        <Box sx={{ mb: 3, mt: 'auto' }}>
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontWeight: 600,
              mb: 1.5,
              display: 'block',
            }}
          >
            Expertise:
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            flexWrap="wrap"
            sx={{ gap: 1 }}
          >
            {skills.map((skill, skillIndex) => (
              <Chip
                key={skillIndex}
                label={skill}
                size="small"
                variant="outlined"
                sx={{
                  fontSize: '0.75rem',
                  borderColor: alpha(theme.palette.primary.main, 0.3),
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    borderColor: theme.palette.primary.main,
                  },
                }}
              />
            ))}
          </Stack>
        </Box>

        {/* Achievements */}
        {achievements.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 600,
                mb: 1,
                display: 'block',
              }}
            >
              Achievements:
            </Typography>
            <Stack spacing={0.5}>
              {achievements.slice(0, 2).map((achievement, index) => (
                <Stack
                  key={index}
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ justifyContent: 'center' }}
                >
                  <Iconify icon="eva:award-outline" width={14} sx={{ color: 'warning.main' }} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.7rem',
                    }}
                  >
                    {achievement}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}

        {/* Social Links */}
        {social && (
          <Stack
            className="social-links"
            direction="row"
            spacing={1}
            justifyContent="center"
            sx={{
              opacity: 0,
              transform: 'translateY(10px)',
              transition: 'all 0.3s ease',
            }}
          >
            {social.linkedin && (
              <Tooltip title="LinkedIn">
                <IconButton
                  size="small"
                  href={social.linkedin}
                  target="_blank"
                  sx={{
                    color: '#0077B5',
                    '&:hover': { backgroundColor: alpha('#0077B5', 0.1) },
                  }}
                >
                  <Iconify icon="eva:linkedin-fill" width={18} />
                </IconButton>
              </Tooltip>
            )}
            {social.github && (
              <Tooltip title="GitHub">
                <IconButton
                  size="small"
                  href={social.github}
                  target="_blank"
                  sx={{
                    color: '#333',
                    '&:hover': { backgroundColor: alpha('#333', 0.1) },
                  }}
                >
                  <Iconify icon="eva:github-fill" width={18} />
                </IconButton>
              </Tooltip>
            )}
            {social.twitter && (
              <Tooltip title="Twitter">
                <IconButton
                  size="small"
                  href={social.twitter}
                  target="_blank"
                  sx={{
                    color: '#1DA1F2',
                    '&:hover': { backgroundColor: alpha('#1DA1F2', 0.1) },
                  }}
                >
                  <Iconify icon="eva:twitter-fill" width={18} />
                </IconButton>
              </Tooltip>
            )}
            {social.email && (
              <Tooltip title="Email">
                <IconButton
                  size="small"
                  href={`mailto:${social.email}`}
                  sx={{
                    color: 'primary.main',
                    '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.1) },
                  }}
                >
                  <Iconify icon="eva:email-fill" width={18} />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        )}
      </Card>
    </m.div>
  );
}
