'use client';

import { useState, useEffect, useRef } from 'react';
import { useScroll } from 'framer-motion';
// @mui
import { alpha, useTheme } from '@mui/material/styles';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Fab from '@mui/material/Fab';
import Paper from '@mui/material/Paper';
import LinearProgress from '@mui/material/LinearProgress';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
// layouts
import MainLayout from 'src/layouts/main';
// components
import ScrollProgress from 'src/components/scroll-progress';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import { LanguageSwitcher } from 'src/components/language-switcher';
// locales
import { useLocales } from 'src/locales';
//
import PortfolioHero from '../portfolio-hero';
import PortfolioAbout from '../portfolio-about';
import PortfolioProjects from '../portfolio-projects';
import PortfolioExperience from '../portfolio-experience';
import PortfolioContact from '../portfolio-contact';

// ----------------------------------------------------------------------

export default function PortfolioView() {
  const theme = useTheme();
  const { scrollYProgress } = useScroll();
  const settings = useSettingsContext();
  const { t } = useLocales();
  
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<string[]>([]);

  // Dynamic loading messages and other content
  const LOADING_MESSAGES = t('portfolio.loading.messages', { returnObjects: true }) as string[];
  
  const NAV_SECTIONS = [
    { id: 'hero', label: t('portfolio.nav.home'), icon: 'material-symbols:home', command: 'cd ~/' },
    { id: 'about', label: t('portfolio.nav.about'), icon: 'material-symbols:person', command: 'cat about.md' },
    {
      id: 'projects',
      label: t('portfolio.nav.projects'),
      icon: 'material-symbols:folder-code',
      command: 'ls projects/',
    },
    {
      id: 'experience',
      label: t('portfolio.nav.experience'),
      icon: 'material-symbols:work',
      command: 'git log --oneline',
    },
    { id: 'contact', label: t('portfolio.nav.contact'), icon: 'material-symbols:mail', command: 'npm run contact' },
  ];

  const SYSTEM_STATS = [
    { label: t('portfolio.stats.uptime'), value: '99.9%', color: '#4ade80' },
    { label: t('portfolio.stats.performance'), value: 'A+', color: '#3b82f6' },
    { label: t('portfolio.stats.security'), value: 'Secure', color: '#8b5cf6' },
    { label: t('portfolio.stats.response'), value: '<100ms', color: '#f59e0b' },
  ];

  // Initialize terminal history with localized content
  useEffect(() => {
    setTerminalHistory([
      t('portfolio.terminal.welcome'),
      t('portfolio.terminal.help_command'),
      '',
    ]);
  }, [t]);

  // Refs for section detection
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Loading simulation
  useEffect(() => {
    const loadingTimer = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(loadingTimer);
          setTimeout(() => {
            setLoading(false);
            setTimeout(() => setShowContent(true), 200);
          }, 300);
          return 100;
        }
        return prev + Math.random() * 25;
      });
    }, 100);

    const messageTimer = setInterval(() => {
      setCurrentMessage((prev) => {
        if (prev >= LOADING_MESSAGES.length - 1) {
          clearInterval(messageTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 400);

    return () => {
      clearInterval(loadingTimer);
      clearInterval(messageTimer);
    };
  }, [LOADING_MESSAGES.length]);

  // Section detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: 'hero', ref: heroRef },
        { id: 'about', ref: aboutRef },
        { id: 'projects', ref: projectsRef },
        { id: 'experience', ref: experienceRef },
        { id: 'contact', ref: contactRef },
      ];

      const currentSection = sections.find((section) => {
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Terminal commands
  const handleTerminalCommand = (command: string) => {
    const newHistory = [...terminalHistory, `$ ${command}`];

    switch (command.toLowerCase().trim()) {
      case 'help':
        newHistory.push(t('portfolio.terminal.commands.help'));
        newHistory.push(`  clear    - ${t('portfolio.terminal.commands.clear')}`);
        newHistory.push(`  about    - ${t('portfolio.terminal.commands.about')}`);
        newHistory.push(`  skills   - ${t('portfolio.terminal.commands.skills')}`);
        newHistory.push(`  contact  - ${t('portfolio.terminal.commands.contact')}`);
        newHistory.push(`  projects - ${t('portfolio.terminal.commands.projects')}`);
        newHistory.push(`  status   - ${t('portfolio.terminal.commands.status')}`);
        break;
      case 'clear':
        setTerminalHistory([
          t('portfolio.terminal.welcome'),
          t('portfolio.terminal.help_command'),
          '',
        ]);
        setTerminalInput('');
        return;
      case 'about': {
        const aboutResponse = t('portfolio.terminal.responses.about');
        aboutResponse.split('\\n').forEach(line => newHistory.push(line));
        break;
      }
      case 'skills': {
        const skillsResponse = t('portfolio.terminal.responses.skills');
        skillsResponse.split('\\n').forEach(line => newHistory.push(line));
        break;
      }
      case 'contact': {
        const contactResponse = t('portfolio.terminal.responses.contact');
        contactResponse.split('\\n').forEach(line => newHistory.push(line));
        break;
      }
      case 'projects': {
        const projectsResponse = t('portfolio.terminal.responses.projects');
        projectsResponse.split('\\n').forEach(line => newHistory.push(line));
        break;
      }
      case 'status': {
        const statusResponse = t('portfolio.terminal.responses.status');
        statusResponse.split('\\n').forEach(line => newHistory.push(line));
        break;
      }
      default:
        newHistory.push(`${t('portfolio.terminal.responses.command_not_found')} ${command}`);
        newHistory.push(t('portfolio.terminal.help_command'));
    }

    setTerminalHistory(newHistory);
    setTerminalInput('');
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <>
        <GlobalStyles
          styles={{
            '@keyframes matrix': {
              '0%': { transform: 'translateY(-100%)', opacity: 0 },
              '50%': { opacity: 1 },
              '100%': { transform: 'translateY(100vh)', opacity: 0 },
            },
            '@keyframes pulse': {
              '0%, 100%': { opacity: 1 },
              '50%': { opacity: 0.5 },
            },
            '@keyframes typewriter': {
              '0%': { width: 0 },
              '100%': { width: '100%' },
            },
            '@keyframes blink': {
              '0%, 50%': { opacity: 1 },
              '51%, 100%': { opacity: 0 },
            },
          }}
        />
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: `linear-gradient(135deg, ${theme.palette.grey[900]} 0%, ${theme.palette.grey[800]} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            overflow: 'hidden',
          }}
        >
          {/* Matrix Background */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              '&::before, &::after': {
                content: '"01010101010101010101"',
                position: 'absolute',
                top: 0,
                color: alpha(theme.palette.primary.main, 0.1),
                fontSize: '1rem',
                fontFamily: 'monospace',
                animation: 'matrix 10s linear infinite',
                pointerEvents: 'none',
              },
              '&::before': {
                left: '20%',
                animationDelay: '0s',
              },
              '&::after': {
                right: '20%',
                animationDelay: '5s',
              },
            }}
          />

          <Stack spacing={4} alignItems="center" sx={{ width: '100%', maxWidth: 600, px: 4 }}>
            {/* Loading Header */}
            <Stack spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'pulse 2s infinite',
                }}
              >
                <Avatar
                  src="/assets/images/avatar/avatar.jpg"
                  sx={{
                    width: 80,
                    height: 80,
                    border: `3px solid ${theme.palette.primary.main}`,
                    boxShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.5)}`,
                  }}
                />
              </Box>
              <Typography
                variant="h4"
                sx={{ color: 'white', fontWeight: 700, fontFamily: 'monospace' }}
              >
                Portfolio System
              </Typography>
              <Typography variant="body1" sx={{ color: 'grey.400', fontFamily: 'monospace' }}>
                Initializing developer environment...
              </Typography>
            </Stack>

            {/* Progress Section */}
            <Box sx={{ width: '100%' }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 1 }}
              >
                <Typography variant="body2" sx={{ color: 'grey.300', fontFamily: 'monospace' }}>
                  Loading Progress
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.primary.main, fontFamily: 'monospace' }}
                >
                  {Math.round(loadingProgress)}%
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={loadingProgress}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: alpha(theme.palette.grey[700], 0.3),
                  '& .MuiLinearProgress-bar': {
                    bgcolor: theme.palette.primary.main,
                    borderRadius: 4,
                  },
                }}
              />
            </Box>

            {/* Loading Messages */}
            <Paper
              sx={{
                p: 3,
                width: '100%',
                bgcolor: alpha(theme.palette.grey[900], 0.8),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                borderRadius: 2,
                minHeight: 120,
              }}
            >
              <Stack spacing={1}>
                {LOADING_MESSAGES.slice(0, currentMessage + 1).map((message, index) => (
                  <Typography
                    key={index}
                    variant="body2"
                    sx={{
                      color: index === currentMessage ? theme.palette.primary.main : 'grey.400',
                      fontFamily: 'monospace',
                      opacity: index === currentMessage ? 1 : 0.7,
                    }}
                  >
                    {index === currentMessage && loadingProgress < 100 ? (
                      <>
                        {message}
                        <Box
                          component="span"
                          sx={{
                            animation: 'blink 1s infinite',
                            ml: 0.5,
                          }}
                        >
                          |
                        </Box>
                      </>
                    ) : (
                      <>✓ {message}</>
                    )}
                  </Typography>
                ))}
              </Stack>
            </Paper>

            {/* System Stats */}
            <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
              {SYSTEM_STATS.map((stat) => (
                <Paper
                  key={stat.label}
                  sx={{
                    p: 2,
                    flex: 1,
                    bgcolor: alpha(theme.palette.grey[800], 0.5),
                    border: `1px solid ${alpha(stat.color, 0.3)}`,
                    borderRadius: 1,
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="caption" sx={{ color: 'grey.400', fontFamily: 'monospace' }}>
                    {stat.label}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ color: stat.color, fontWeight: 700, fontFamily: 'monospace' }}
                  >
                    {stat.value}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </Stack>
        </Box>
      </>
    );
  }

  return (
    <>
      <GlobalStyles
        styles={{
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px) scale(1)', opacity: 1 },
            '50%': { transform: 'translateY(-8px) scale(1.02)', opacity: 0.95 },
          },
          '@keyframes glow': {
            '0%, 100%': { boxShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.3)}` },
            '50%': { boxShadow: `0 0 30px ${alpha(theme.palette.primary.main, 0.6)}` },
          },
          '@keyframes slideInRight': {
            '0%': { transform: 'translateX(100%) scale(0.9)', opacity: 0 },
            '100%': { transform: 'translateX(0) scale(1)', opacity: 1 },
          },
          '@keyframes slideInUp': {
            '0%': { transform: 'translateY(60px) scale(0.95)', opacity: 0 },
            '100%': { transform: 'translateY(0) scale(1)', opacity: 1 },
          },
          '@keyframes fadeInScale': {
            '0%': { transform: 'scale(0.8)', opacity: 0 },
            '50%': { transform: 'scale(1.05)', opacity: 0.8 },
            '100%': { transform: 'scale(1)', opacity: 1 },
          },
          '@keyframes smoothBounce': {
            '0%': { transform: 'translateY(0) scale(1)' },
            '20%': { transform: 'translateY(-5px) scale(1.02)' },
            '40%': { transform: 'translateY(0) scale(1)' },
            '60%': { transform: 'translateY(-2px) scale(1.01)' },
            '80%': { transform: 'translateY(0) scale(1)' },
            '100%': { transform: 'translateY(0) scale(1)' },
          },
          body: {
            scrollBehavior: 'smooth',
          },
          '*': {
            scrollMarginTop: '100px',
          },
        }}
      />

      <MainLayout>
        <ScrollProgress scrollYProgress={scrollYProgress} />

        {/* Enhanced Responsive Command Line Navigation */}
        <Paper
          sx={{
            position: 'fixed',
            top: { xs: 10, md: 20 },
            left: { xs: 10, md: 20 },
            right: { xs: 10, md: 20 },
            zIndex: 1000,
            p: { xs: 1.5, md: 2 },
            bgcolor: alpha(theme.palette.grey[900], 0.95),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
            borderRadius: { xs: 1.5, md: 2 },
            backdropFilter: 'blur(20px)',
            transform: showContent ? 'translateY(0) scale(1)' : 'translateY(-120px) scale(0.95)',
            opacity: showContent ? 1 : 0,
            transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
            animation: showContent ? 'slideInUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none',
          }}
        >
          <Stack 
            direction="row" 
            spacing={{ xs: 1, md: 2 }} 
            alignItems="center"
            sx={{ minHeight: { xs: 32, md: 40 } }}
          >
            {/* Terminal Dots */}
            <Stack direction="row" spacing={0.5} alignItems="center">
              <Box 
                sx={{ 
                  width: { xs: 6, md: 8 }, 
                  height: { xs: 6, md: 8 }, 
                  borderRadius: '50%', 
                  bgcolor: '#ff5f57' 
                }} 
              />
              <Box 
                sx={{ 
                  width: { xs: 6, md: 8 }, 
                  height: { xs: 6, md: 8 }, 
                  borderRadius: '50%', 
                  bgcolor: '#ffbd2e' 
                }} 
              />
              <Box 
                sx={{ 
                  width: { xs: 6, md: 8 }, 
                  height: { xs: 6, md: 8 }, 
                  borderRadius: '50%', 
                  bgcolor: '#28ca42' 
                }} 
              />
            </Stack>

            {/* Terminal Title - Hidden on very small screens */}
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'grey.400', 
                fontFamily: 'monospace',
                fontSize: { xs: '0.65rem', md: '0.75rem' },
                display: { xs: 'none', sm: 'block' },
                whiteSpace: 'nowrap',
              }}
            >
              nhivo@portfolio:~$
            </Typography>

            {/* Navigation Items - Scrollable on mobile */}
            <Box 
              sx={{ 
                flex: 1, 
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <Stack 
                direction="row" 
                spacing={{ xs: 0.5, md: 1 }}
                sx={{
                  overflowX: 'auto',
                  overflowY: 'hidden',
                  pb: { xs: 0.5, md: 0 },
                  '&::-webkit-scrollbar': {
                    height: 2,
                    display: { xs: 'block', md: 'none' },
                  },
                  '&::-webkit-scrollbar-track': {
                    background: alpha(theme.palette.grey[700], 0.3),
                    borderRadius: 1,
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background: alpha(theme.palette.primary.main, 0.5),
                    borderRadius: 1,
                    '&:hover': {
                      background: alpha(theme.palette.primary.main, 0.7),
                    },
                  },
                }}
              >
                {NAV_SECTIONS.map((section, index) => (
                  <Chip
                    key={section.id}
                    icon={
                      <Iconify 
                        icon={section.icon} 
                        sx={{ 
                          width: { xs: 12, md: 16 },
                          height: { xs: 12, md: 16 },
                        }} 
                      />
                    }
                    label={section.label}
                    onClick={() => scrollToSection(section.id)}
                    sx={{
                      bgcolor:
                        activeSection === section.id
                          ? alpha(theme.palette.primary.main, 0.25)
                          : 'transparent',
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                      color: activeSection === section.id ? theme.palette.primary.main : 'grey.400',
                      fontFamily: 'monospace',
                      fontSize: { xs: '0.65rem', md: '0.75rem' },
                      height: { xs: 24, md: 32 },
                      minWidth: { xs: 'auto', md: 'auto' },
                      px: { xs: 1, md: 1.5 },
                      flexShrink: 0,
                      transform: activeSection === section.id ? 'scale(1.05)' : 'scale(1)',
                      boxShadow:
                        activeSection === section.id
                          ? `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`
                          : 'none',
                      animation: showContent
                        ? `fadeInScale 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s both`
                        : 'none',
                      '& .MuiChip-label': {
                        px: { xs: 0.5, md: 1 },
                        fontSize: 'inherit',
                        display: { xs: 'none', sm: 'block' },
                      },
                      '& .MuiChip-icon': {
                        ml: { xs: 0, sm: 0.5 },
                        mr: { xs: 0, sm: -0.5 },
                      },
                      '&:hover': {
                        bgcolor: alpha(theme.palette.primary.main, 0.15),
                        transform: 'scale(1.08) translateY(-2px)',
                        boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.25)}`,
                        borderColor: theme.palette.primary.main,
                      },
                      '&:active': {
                        transform: 'scale(0.98)',
                      },
                      transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </Stack>

              {/* Fade gradient for mobile scroll indication */}
              <Box
                sx={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: 20,
                  background: `linear-gradient(to left, ${alpha(theme.palette.grey[900], 0.95)}, transparent)`,
                  pointerEvents: 'none',
                  display: { xs: 'block', md: 'none' },
                }}
              />
            </Box>

            {/* Terminal Button - Smaller on mobile */}
            <Tooltip title="Open Terminal">
              <Fab
                size="small"
                onClick={() => setIsTerminalOpen(!isTerminalOpen)}
                sx={{
                  bgcolor: alpha(theme.palette.secondary.main, 0.2),
                  border: `1px solid ${alpha(theme.palette.secondary.main, 0.3)}`,
                  width: { xs: 32, md: 40 },
                  height: { xs: 32, md: 40 },
                  minHeight: { xs: 32, md: 40 },
                  '&:hover': {
                    bgcolor: alpha(theme.palette.secondary.main, 0.3),
                  },
                }}
              >
                <Iconify
                  icon="material-symbols:terminal"
                  sx={{ 
                    color: theme.palette.secondary.main,
                    width: { xs: 16, md: 20 },
                    height: { xs: 16, md: 20 },
                  }}
                />
              </Fab>
            </Tooltip>

            {/* Language Switcher */}
            <Box
              sx={{
                transform: showContent ? 'translateY(0) scale(1)' : 'translateY(-20px) scale(0.8)',
                opacity: showContent ? 1 : 0,
                transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s',
              }}
            >
              <LanguageSwitcher />
            </Box>
          </Stack>
        </Paper>

        {/* Enhanced Responsive Terminal Modal */}
        {isTerminalOpen && (
          <Paper
            sx={{
              position: 'fixed',
              bottom: { xs: 10, md: 20 },
              right: { xs: 10, md: 20 },
              left: { xs: 10, sm: 'auto' },
              width: { 
                xs: 'calc(100vw - 20px)', 
                sm: 400, 
                md: 500,
                lg: 600 
              },
              maxWidth: { xs: 'none', sm: 500 },
              height: { 
                xs: 'calc(100vh - 120px)', 
                sm: 350,
                md: 400,
                lg: 450
              },
              maxHeight: { xs: '70vh', sm: '80vh' },
              zIndex: 1001,
              bgcolor: alpha(theme.palette.grey[900], 0.95),
              border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
              borderRadius: { xs: 2, md: 2 },
              backdropFilter: 'blur(20px)',
              animation: 'slideInRight 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.3)}`,
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `linear-gradient(135deg, 
                  ${alpha(theme.palette.primary.main, 0.05)}, 
                  transparent
                )`,
                borderRadius: 'inherit',
                pointerEvents: 'none',
              },
            }}
          >
            {/* Enhanced Terminal Header */}
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{
                p: { xs: 1, md: 1.5 },
                borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                minHeight: { xs: 40, md: 48 },
              }}
            >
              <Stack direction="row" spacing={0.5} alignItems="center">
                <Box 
                  sx={{ 
                    width: { xs: 6, md: 8 }, 
                    height: { xs: 6, md: 8 }, 
                    borderRadius: '50%', 
                    bgcolor: '#ff5f57',
                    animation: 'pulse 2s infinite',
                  }} 
                />
                <Box 
                  sx={{ 
                    width: { xs: 6, md: 8 }, 
                    height: { xs: 6, md: 8 }, 
                    borderRadius: '50%', 
                    bgcolor: '#ffbd2e',
                    animation: 'pulse 2s infinite',
                    animationDelay: '0.5s',
                  }} 
                />
                <Box 
                  sx={{ 
                    width: { xs: 6, md: 8 }, 
                    height: { xs: 6, md: 8 }, 
                    borderRadius: '50%', 
                    bgcolor: '#28ca42',
                    animation: 'pulse 2s infinite',
                    animationDelay: '1s',
                  }} 
                />
                <Typography
                  variant="caption"
                  sx={{ 
                    ml: 1, 
                    color: 'grey.400', 
                    fontFamily: 'monospace',
                    fontSize: { xs: '0.7rem', md: '0.75rem' },
                    fontWeight: 600,
                  }}
                >
                  Terminal
                </Typography>
              </Stack>
              
              {/* Close Button */}
              <Fab
                size="small"
                onClick={() => setIsTerminalOpen(false)}
                sx={{
                  width: { xs: 20, md: 24 },
                  height: { xs: 20, md: 24 },
                  minHeight: { xs: 20, md: 24 },
                  bgcolor: 'transparent',
                  '&:hover': { 
                    bgcolor: alpha('#ff5f57', 0.2),
                    transform: 'scale(1.1)',
                  },
                  '&:active': {
                    transform: 'scale(0.95)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <Iconify 
                  icon="material-symbols:close" 
                  sx={{ 
                    color: '#ff5f57', 
                    width: { xs: 12, md: 14 },
                    height: { xs: 12, md: 14 },
                  }} 
                />
              </Fab>
            </Stack>

            {/* Enhanced Terminal Content */}
            <Box 
              sx={{ 
                flex: 1, 
                p: { xs: 1.5, md: 2 }, 
                overflow: 'auto',
                '&::-webkit-scrollbar': {
                  width: { xs: 4, md: 6 },
                },
                '&::-webkit-scrollbar-track': {
                  background: alpha(theme.palette.grey[700], 0.2),
                  borderRadius: 3,
                },
                '&::-webkit-scrollbar-thumb': {
                  background: alpha(theme.palette.primary.main, 0.5),
                  borderRadius: 3,
                  '&:hover': {
                    background: alpha(theme.palette.primary.main, 0.7),
                  },
                },
              }}
            >
              <Stack spacing={0.3}>
                {terminalHistory.map((line, index) => (
                  <Typography
                    key={index}
                    variant="body2"
                    sx={{
                      color: line.startsWith('$') ? theme.palette.primary.main : 'grey.300',
                      fontFamily: 'monospace',
                      fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem' },
                      lineHeight: 1.4,
                      wordBreak: 'break-word',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {line}
                  </Typography>
                ))}
              </Stack>
            </Box>

            {/* Enhanced Terminal Input */}
            <Stack
              direction="row"
              alignItems="center"
              sx={{
                p: { xs: 1.5, md: 2 },
                borderTop: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                minHeight: { xs: 40, md: 48 },
                gap: 1,
              }}
            >
              <Typography
                variant="body2"
                sx={{ 
                  color: theme.palette.primary.main, 
                  fontFamily: 'monospace',
                  fontSize: { xs: '0.75rem', md: '0.8rem' },
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                $
              </Typography>
              <Box
                component="input"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleTerminalCommand(terminalInput);
                  }
                }}
                sx={{
                  flex: 1,
                  bgcolor: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'white',
                  fontFamily: 'monospace',
                  fontSize: { xs: '0.75rem', md: '0.8rem' },
                  minWidth: 0, // Allows input to shrink
                  '&::placeholder': {
                    color: alpha(theme.palette.grey[400], 0.7),
                    fontSize: 'inherit',
                  },
                }}
                placeholder="Type command..."
              />
            </Stack>
          </Paper>
        )}

        {/* Main Content with smooth transitions */}
        <Box
          sx={{
            opacity: showContent ? 1 : 0,
            transform: showContent ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.98)',
            transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            animation: showContent ? 'slideInUp 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
          }}
        >
          <Box ref={heroRef} id="hero">
            <PortfolioHero />
          </Box>

          <Box
            sx={{
              overflow: 'hidden',
              position: 'relative',
              bgcolor: 'background.default',
            }}
          >
            <Box ref={aboutRef} id="about">
              <PortfolioAbout />
            </Box>

            <Box ref={projectsRef} id="projects">
              <PortfolioProjects />
            </Box>

            <Box ref={experienceRef} id="experience">
              <PortfolioExperience />
            </Box>

            <Box ref={contactRef} id="contact">
              <PortfolioContact />
            </Box>
          </Box>
        </Box>

        {/* Floating Action Buttons */}
        <Box
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000,
            opacity: showContent ? 1 : 0,
            transform: showContent ? 'translateX(0) scale(1)' : 'translateX(100px) scale(0.8)',
            transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <Stack spacing={2}>
            {/* Settings Button */}
            <Tooltip title="Settings" placement="left">
              <Fab
                size="medium"
                onClick={settings.onToggle}
                sx={{
                  bgcolor: alpha(theme.palette.primary.main, 0.9),
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                  color: 'white',
                  fontFamily: 'monospace',
                  animation: showContent
                    ? 'smoothBounce 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s both'
                    : 'none',
                  '&:hover': {
                    bgcolor: theme.palette.primary.main,
                    boxShadow: `0 12px 28px ${alpha(theme.palette.primary.main, 0.4)}`,
                    transform: 'scale(1.1) translateY(-2px)',
                  },
                  '&:active': {
                    transform: 'scale(0.95)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <Iconify icon="material-symbols:settings" width={24} />
              </Fab>
            </Tooltip>

            {/* Download CV Button */}
            <Tooltip title="Download CV" placement="left">
              <Fab
                size="medium"
                href="/CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  bgcolor: alpha(theme.palette.secondary.main, 0.9),
                  border: `1px solid ${alpha(theme.palette.secondary.main, 0.3)}`,
                  color: 'white',
                  fontFamily: 'monospace',
                  animation: showContent
                    ? 'smoothBounce 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.8s both'
                    : 'none',
                  '&:hover': {
                    bgcolor: theme.palette.secondary.main,
                    boxShadow: `0 12px 28px ${alpha(theme.palette.secondary.main, 0.4)}`,
                    transform: 'scale(1.1) translateY(-2px)',
                  },
                  '&:active': {
                    transform: 'scale(0.95)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <Iconify icon="material-symbols:download" width={24} />
              </Fab>
            </Tooltip>

            {/* Terminal Toggle Button */}
            <Tooltip title="Terminal" placement="left">
              <Fab
                size="medium"
                onClick={() => setIsTerminalOpen(!isTerminalOpen)}
                sx={{
                  bgcolor: alpha(theme.palette.info.main, 0.9),
                  border: `1px solid ${alpha(theme.palette.info.main, 0.3)}`,
                  color: 'white',
                  fontFamily: 'monospace',
                  animation: showContent
                    ? 'smoothBounce 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 1.0s both'
                    : 'none',
                  '&:hover': {
                    bgcolor: theme.palette.info.main,
                    boxShadow: `0 12px 28px ${alpha(theme.palette.info.main, 0.4)}`,
                    transform: 'scale(1.1) translateY(-2px)',
                  },
                  '&:active': {
                    transform: 'scale(0.95)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <Iconify icon="material-symbols:terminal" width={24} />
              </Fab>
            </Tooltip>

            {/* Scroll to Top Button */}
            <Tooltip title="Back to Top" placement="left">
              <Fab
                size="medium"
                onClick={() => scrollToSection('hero')}
                sx={{
                  bgcolor: alpha(theme.palette.success.main, 0.9),
                  border: `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
                  color: 'white',
                  fontFamily: 'monospace',
                  animation: showContent
                    ? 'smoothBounce 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 1.2s both'
                    : 'none',
                  '&:hover': {
                    bgcolor: theme.palette.success.main,
                    boxShadow: `0 12px 28px ${alpha(theme.palette.success.main, 0.4)}`,
                    transform: 'scale(1.1) translateY(-2px)',
                  },
                  '&:active': {
                    transform: 'scale(0.95)',
                  },
                  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <Iconify icon="material-symbols:keyboard-arrow-up" width={24} />
              </Fab>
            </Tooltip>
          </Stack>
        </Box>
      </MainLayout>
    </>
  );
}
