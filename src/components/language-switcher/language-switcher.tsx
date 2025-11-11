'use client';

import { useState } from 'react';
// @mui
import { alpha } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
// components
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

export default function LanguageSwitcher() {
  const { allLangs, currentLang, onChangeLang } = useLocales();

  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);

  const handleOpenPopover = (event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  };

  const handleClosePopover = () => {
    setOpenPopover(null);
  };

  const handleChangeLang = (newLang: string) => {
    onChangeLang(newLang);
    handleClosePopover();
  };

  return (
    <>
      <Button
        disableRipple
        color="inherit"
        onClick={handleOpenPopover}
        sx={{
          p: 0,
          width: 44,
          height: 44,
          borderRadius: 1,
          '&:hover': {
            backgroundColor: 'transparent',
          }
        }}
      >
        <Iconify icon={currentLang.icon} width={24} />
      </Button>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            width: 180,
            mt: 0.5,
            overflow: 'inherit',
            boxShadow: (theme: any) => theme.customShadows?.dropdown || `0 20px 40px -4px ${alpha(theme.palette.common.black, 0.15)}`,
            border: (theme: any) => `1px solid ${alpha(theme.palette.grey[500], 0.12)}`,
          },
        }}
      >
        <MenuList
          disablePadding
          sx={{
            p: 0.5,
            gap: 0.5,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {allLangs.map((option) => (
            <MenuItem
              key={option.value}
              selected={option.value === currentLang.value}
              onClick={() => handleChangeLang(option.value)}
              sx={{
                py: 1,
                px: 1.5,
                gap: 1.5,
                borderRadius: 0.75,
                typography: 'body2',
                textTransform: 'capitalize',
              }}
            >
              <ListItemIcon sx={{ minWidth: 28 }}>
                <Iconify icon={option.icon} width={20} />
              </ListItemIcon>

              <ListItemText primary={option.label} />

              {option.value === currentLang.value && (
                <Iconify icon="eva:checkmark-fill" width={16} />
              )}
            </MenuItem>
          ))}
        </MenuList>
      </Popover>
    </>
  );
} 