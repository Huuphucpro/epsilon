'use client';

import { m } from 'framer-motion';
// @mui
import { alpha } from '@mui/material/styles';
import Fab from '@mui/material/Fab';
import Badge from '@mui/material/Badge';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
// components
import Iconify from '../iconify';
import { useSettingsContext } from './context';

// ----------------------------------------------------------------------

export default function SettingsButton() {
  const settings = useSettingsContext();

  return (
    <m.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8, ease: 'easeOut' }}
    >
      <Box
        sx={{
          position: 'fixed',
          right: 24,
          bottom: 24,
          zIndex: 999,
        }}
      >
        <m.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <Tooltip title="Settings" placement="left">
            <Badge color="error" variant="dot" invisible={!settings.canReset}>
              <Fab
                color="primary"
                onClick={settings.onToggle}
                sx={{
                  width: 56,
                  height: 56,
                  boxShadow: (theme) => `0 8px 32px ${alpha(theme.palette.primary.main, 0.3)}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                    boxShadow: (theme) => `0 12px 40px ${alpha(theme.palette.primary.main, 0.4)}`,
                  },
                }}
              >
                <Iconify icon="solar:settings-bold-duotone" width={24} />
              </Fab>
            </Badge>
          </Tooltip>
        </m.div>
      </Box>
    </m.div>
  );
}
