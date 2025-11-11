'use client';

import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
// components
import { varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

interface ProcessCardProps {
  step: string;
  title: string;
  description: string;
  icon: string;
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  features?: string[];
  timeline?: string;
}

export default function ProcessCard({
  step,
  title,
  description,
  icon,
  color,
  features = [],
  timeline,
}: ProcessCardProps) {
  const theme = useTheme();

  return (
    <m.div variants={varFade().inUp}>
      <Card
        sx={{
          p: 4,
          height: '100%',
          minHeight: '480px',
          textAlign: 'center',
          position: 'relative',
          border: `1px solid ${alpha(theme.palette[color].main, 0.2)}`,
          display: 'flex',
          flexDirection: 'column',
          '&:hover': {
            boxShadow: `0 8px 32px ${alpha(theme.palette[color].main, 0.12)}`,
            transform: 'translateY(-8px)',
            transition: 'all 0.3s ease',
            '& .step-number': {
              transform: 'scale(1.1)',
              transition: 'transform 0.3s ease',
            },
          },
        }}
      >

        {/* Icon */}
        <Box sx={{ mt: 3, mb: 3 }}>
          <Iconify
            icon={icon}
            width={56}
            sx={{
              color: `${color}.main`,
              filter: `drop-shadow(0 2px 4px ${alpha(theme.palette[color].main, 0.2)})`,
            }}
          />
        </Box>

        {/* Title */}
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: 'text.primary' }}>
          {title}
        </Typography>

        {/* Timeline Chip */}
        {timeline && (
          <Chip
            label={timeline}
            size="small"
            sx={{
              mb: 2,
              backgroundColor: alpha(theme.palette[color].main, 0.1),
              color: `${color}.main`,
              fontWeight: 600,
              alignSelf: 'center',
            }}
          />
        )}

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            mb: 3,
            lineHeight: 1.6,
            flex: 1,
          }}
        >
          {description}
        </Typography>

        {/* Features List */}
        {features.length > 0 && (
          <Box sx={{ mt: 'auto' }}>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 600,
                mb: 1.5,
                display: 'block',
              }}
            >
              Key Features:
            </Typography>
            <Stack spacing={1}>
              {features.map((feature, index) => (
                <Stack
                  key={index}
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ justifyContent: 'flex-start' }}
                >
                  <Iconify
                    icon="eva:checkmark-circle-2-outline"
                    width={16}
                    sx={{ color: `${color}.main`, flexShrink: 0 }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      textAlign: 'left',
                      fontSize: '0.75rem',
                    }}
                  >
                    {feature}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}
      </Card>
    </m.div>
  );
}
