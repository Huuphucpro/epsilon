'use client';

import { useState } from 'react';
import { m } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Unstable_Grid2';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import Chip from '@mui/material/Chip';
// components
import NavHeader from 'src/components/nav-header/nav-header';
import { SettingsDrawer } from 'src/components/settings';
import SettingsButton from 'src/components/settings/settings-button';
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
// locales
import { useLocales } from 'src/locales';

// ----------------------------------------------------------------------

export default function ContactView() {
  const theme = useTheme();
  const { t } = useLocales();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
    timeline: '',
  });

  const handleChange = (field: string) => (event: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const CONTACT_INFO = [
    {
      title: t('contact.info.office.title'),
      description: t('contact.info.office.description'),
      icon: 'eva:pin-outline',
      color: '#00A76F',
      details: [
        t('contact.info.office.address'),
        t('contact.info.office.hours'),
        t('contact.info.office.parking'),
      ],
    },
    {
      title: t('contact.info.phone.title'),
      description: t('contact.info.phone.description'),
      icon: 'eva:phone-outline',
      color: '#1877F2',
      details: [
        t('contact.info.phone.hotline'),
        t('contact.info.phone.email'),
        t('contact.info.phone.social'),
      ],
    },
    {
      title: t('contact.info.support.title'),
      description: t('contact.info.support.description'),
      icon: 'eva:headphones-outline',
      color: '#FF5630',
      details: [
        t('contact.info.support.email'),
        t('contact.info.support.emergency'),
        t('contact.info.support.remote'),
      ],
    },
    {
      title: t('contact.info.social.title'),
      description: t('contact.info.social.description'),
      icon: 'eva:share-outline',
      color: '#8E33FF',
      details: [
        t('contact.info.social.linkedin'),
        t('contact.info.social.facebook'),
        t('contact.info.social.github'),
      ],
    },
  ];

  const SERVICE_OPTIONS = [
    t('contact.services.web'),
    t('contact.services.mobile'),
    t('contact.services.cloud'),
    t('contact.services.ai'),
    t('contact.services.ecommerce'),
    t('contact.services.consulting'),
    t('contact.services.devops'),
    t('contact.services.design'),
    t('contact.services.other'),
  ];

  const BUDGET_OPTIONS = [
    t('contact.budget.under50'),
    t('contact.budget.50to100'),
    t('contact.budget.100to300'),
    t('contact.budget.300to500'),
    t('contact.budget.over500'),
    t('contact.budget.undecided'),
  ];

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
              {t('contact.title')}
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
              {t('contact.subtitle')}
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Stack
              direction="row"
              spacing={2}
              justifyContent="center"
              flexWrap="wrap"
              sx={{ gap: 1 }}
            >
              <Chip label={t('contact.freeConsultation')} color="primary" />
              <Chip label={t('contact.responseWithin24h')} color="secondary" />
              <Chip label={t('contact.detailedQuote')} variant="outlined" />
            </Stack>
          </m.div>
        </Stack>
      </Container>
    </Box>
  );

  const renderContactInfo = (
    <Container component={MotionViewport} sx={{ py: { xs: 6, md: 10 } }}>
      <Grid container spacing={4}>
        {CONTACT_INFO.map((info, index) => (
          <Grid key={info.title} xs={12} sm={6} md={3}>
            <m.div variants={varFade().inUp} whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
              <Card
                sx={{
                  p: 4,
                  height: '100%',
                  textAlign: 'center',
                  border: `1px solid ${alpha(info.color, 0.2)}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: `0 24px 48px ${alpha(info.color, 0.12)}`,
                    '& .contact-icon': {
                      backgroundColor: info.color,
                      color: 'white',
                      transform: 'scale(1.1)',
                    },
                  },
                }}
              >
                <Stack spacing={3}>
                  <Box
                    className="contact-icon"
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '16px',
                      backgroundColor: alpha(info.color, 0.08),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Iconify icon={info.icon} width={28} sx={{ color: info.color }} />
                  </Box>

                  <Stack spacing={1}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {info.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {info.description}
                    </Typography>
                  </Stack>

                  <Stack spacing={1}>
                    {info.details.map((detail) => (
                      <Typography
                        key={detail}
                        variant="caption"
                        sx={{ color: 'text.secondary', fontWeight: 500 }}
                      >
                        {detail}
                      </Typography>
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

  const renderContactForm = (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: alpha(theme.palette.grey[100], 0.4),
      }}
    >
      <Container component={MotionViewport}>
        <Grid container spacing={8} alignItems="center">
          <Grid xs={12} md={6}>
            <m.div variants={varFade().inLeft}>
              <Stack spacing={5}>
                <Stack spacing={3}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      color: 'text.primary',
                      lineHeight: 1.3,
                    }}
                  >
                    {t('contact.startProject')}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.8,
                    }}
                  >
                    {t('contact.projectDetails')}
                  </Typography>
                </Stack>

                <Stack spacing={3}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {t('contact.whyChooseEpsilon')}
                  </Typography>

                  {[
                    'Đội ngũ chuyên gia 8+ năm kinh nghiệm',
                    'Quy trình phát triển chuẩn quốc tế',
                    'Hỗ trợ 24/7 và bảo hành dài hạn',
                    'Công nghệ tiên tiến và bảo mật cao',
                  ].map((benefit) => (
                    <Box
                      key={benefit}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                      }}
                    >
                      <Iconify
                        icon="eva:checkmark-circle-2-fill"
                        width={20}
                        sx={{ color: 'primary.main', flexShrink: 0 }}
                      />
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {benefit}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Stack>
            </m.div>
          </Grid>

          <Grid xs={12} md={6}>
            <m.div variants={varFade().inRight}>
              <Card
                sx={{
                  p: 4,
                  boxShadow: `0 20px 60px ${alpha(theme.palette.grey[900], 0.08)}`,
                  border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
                }}
              >
                <Stack spacing={4} component="form" onSubmit={handleSubmit}>
                  <Typography variant="h5" sx={{ fontWeight: 700, textAlign: 'center' }}>
                    {t('contact.requestConsultation')}
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label={t('contact.name')}
                        value={formData.name}
                        onChange={handleChange('name')}
                        required
                      />
                    </Grid>
                    <Grid xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label={t('contact.email')}
                        type="email"
                        value={formData.email}
                        onChange={handleChange('email')}
                        required
                      />
                    </Grid>
                    <Grid xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label={t('contact.phone')}
                        value={formData.phone}
                        onChange={handleChange('phone')}
                        required
                      />
                    </Grid>
                    <Grid xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label={t('contact.company')}
                        value={formData.company}
                        onChange={handleChange('company')}
                      />
                    </Grid>
                    <Grid xs={12} sm={6}>
                      <FormControl fullWidth>
                        <InputLabel>{t('contact.serviceInterest')}</InputLabel>
                        <Select
                          value={formData.service}
                          onChange={handleChange('service')}
                          label={t('contact.serviceInterest')}
                          required
                        >
                          {SERVICE_OPTIONS.map((service) => (
                            <MenuItem key={service} value={service}>
                              {service}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid xs={12} sm={6}>
                      <FormControl fullWidth>
                        <InputLabel>{t('contact.estimatedBudget')}</InputLabel>
                        <Select
                          value={formData.budget}
                          onChange={handleChange('budget')}
                          label={t('contact.estimatedBudget')}
                        >
                          {BUDGET_OPTIONS.map((budget) => (
                            <MenuItem key={budget} value={budget}>
                              {budget}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid xs={12}>
                      <TextField
                        fullWidth
                        label={t('contact.timeline')}
                        placeholder={t('contact.timelinePlaceholder') || ''}
                        value={formData.timeline}
                        onChange={handleChange('timeline')}
                      />
                    </Grid>
                    <Grid xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label={t('contact.projectDescription')}
                        placeholder={t('contact.projectDescriptionPlaceholder') || ''}
                        value={formData.message}
                        onChange={handleChange('message')}
                        required
                      />
                    </Grid>
                  </Grid>

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    startIcon={<Iconify icon="eva:paper-plane-outline" />}
                    sx={{
                      py: 2,
                      fontSize: '1rem',
                      fontWeight: 600,
                      borderRadius: 2,
                    }}
                  >
                    {t('contact.sendRequest')}
                  </Button>

                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      textAlign: 'center',
                      lineHeight: 1.6,
                    }}
                  >
                    {t('contact.privacyNotice')}{' '}
                    <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>
                      {t('contact.privacyPolicy')}
                    </Box>
                  </Typography>
                </Stack>
              </Card>
            </m.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );

  const renderMap = (
    <Container component={MotionViewport} sx={{ py: { xs: 6, md: 10 } }}>
      <m.div variants={varFade().inUp}>
        <Stack spacing={5} sx={{ textAlign: 'center' }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2rem', md: '2.5rem' },
              color: 'text.primary',
            }}
          >
            {t('contact.visitOffice')}
          </Typography>

          <Box
            sx={{
              height: 400,
              borderRadius: 4,
              overflow: 'hidden',
              position: 'relative',
              backgroundColor: alpha(theme.palette.grey[500], 0.12),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
            }}
          >
            <Stack spacing={2} alignItems="center">
              <Iconify icon="eva:pin-outline" width={48} sx={{ color: 'primary.main' }} />
              <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 600 }}>
                {t('contact.officeMap')}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {t('contact.officeAddress')}
              </Typography>
              <Button
                variant="outlined"
                startIcon={<Iconify icon="eva:external-link-outline" />}
                sx={{ mt: 2 }}
              >
                {t('contact.viewOnGoogleMaps')}
              </Button>
            </Stack>
          </Box>
        </Stack>
      </m.div>
    </Container>
  );

  return (
    <Box>
      <NavHeader />

      {renderHero}

      {renderContactInfo}

      {renderContactForm}

      {renderMap}

      <SettingsButton />
      <SettingsDrawer />
    </Box>
  );
}
