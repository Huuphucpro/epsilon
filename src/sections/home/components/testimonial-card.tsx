'use client';

import { m } from 'framer-motion';
// @mui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Rating from '@mui/material/Rating';
// components
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

interface TestimonialCardProps {
  name: string;
  role: string;
  company?: string;
  avatar: string;
  rating: number;
  comment: string;
  project?: string;
  date?: string;
  verified?: boolean;
}

export default function TestimonialCard({
  name,
  role,
  company,
  avatar,
  rating,
  comment,
  project,
  date,
  verified = false,
}: TestimonialCardProps) {
  const theme = useTheme();

  return (
    <m.div variants={varFade().inUp}>
      <Card
        sx={{
          p: 4,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          '&:hover': {
            boxShadow: theme.customShadows.z24,
            transform: 'translateY(-8px)',
            transition: 'all 0.3s ease',
          },
        }}
      >
        {/* Verified Badge */}
        {verified && (
          <Chip
            icon={<Iconify icon="eva:checkmark-circle-2-fill" width={16} />}
            label="Verified"
            size="small"
            color="success"
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              fontSize: '0.75rem',
            }}
          />
        )}

        {/* Rating */}
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
          <Rating
            value={rating}
            readOnly
            size="small"
            sx={{
              '& .MuiRating-iconFilled': {
                color: 'warning.main',
              },
            }}
          />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            {rating}/5
          </Typography>
        </Stack>

        {/* Quote Icon */}
        <Box sx={{ mb: 2 }}>
          <Iconify
            icon="eva:quote-left-outline"
            width={32}
            sx={{
              color: 'primary.main',
              opacity: 0.3,
            }}
          />
        </Box>

        {/* Comment */}
        <Typography
          variant="body1"
          sx={{
            fontStyle: 'italic',
            lineHeight: 1.7,
            mb: 3,
            flex: 1,
            color: 'text.primary',
          }}
        >
          &ldquo;{comment}&rdquo;
        </Typography>

        {/* Project Info */}
        {project && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              Project:
            </Typography>
            <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
              {project}
            </Typography>
          </Box>
        )}

        {/* Author Info */}
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 'auto' }}>
          <Avatar
            src={avatar}
            sx={{
              width: 56,
              height: 56,
              border: `2px solid ${theme.palette.primary.main}`,
            }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
              {name}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
              {role}
            </Typography>
            {company && (
              <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
                {company}
              </Typography>
            )}
          </Box>
          {date && (
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {date}
            </Typography>
          )}
        </Stack>
      </Card>
    </m.div>
  );
}
