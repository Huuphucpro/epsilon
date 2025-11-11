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
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import LinearProgress from '@mui/material/LinearProgress';
// components
import { MotionViewport, varFade } from 'src/components/animate';
import Iconify from 'src/components/iconify';
import { useTable, TableHeadCustom, TablePaginationCustom } from 'src/components/table';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'project', label: 'Project', width: 200 },
  { id: 'client', label: 'Client', width: 160 },
  { id: 'status', label: 'Status', width: 120 },
  { id: 'progress', label: 'Progress', width: 140 },
  { id: 'revenue', label: 'Revenue', width: 120 },
  { id: 'deadline', label: 'Deadline', width: 140 },
  { id: 'actions', label: 'Actions', width: 80 },
];

const PROJECTS_DATA = [
  {
    id: '1',
    name: 'E-commerce Platform',
    client: 'TechCorp',
    avatar: '/assets/images/avatar/avatar_1.jpg',
    status: 'active',
    progress: 85,
    revenue: '$45,000',
    deadline: '2024-03-15',
    type: 'Web Development',
  },
  {
    id: '2',
    name: 'Mobile Banking App',
    client: 'FinanceHub',
    avatar: '/assets/images/avatar/avatar_2.jpg',
    status: 'review',
    progress: 92,
    revenue: '$72,000',
    deadline: '2024-02-28',
    type: 'Mobile App',
  },
  {
    id: '3',
    name: 'Cloud Migration',
    client: 'DataSystems',
    avatar: '/assets/images/avatar/avatar_3.jpg',
    status: 'completed',
    progress: 100,
    revenue: '$128,000',
    deadline: '2024-01-20',
    type: 'Cloud Solutions',
  },
  {
    id: '4',
    name: 'AI Analytics Dashboard',
    client: 'SmartTech',
    avatar: '/assets/images/avatar/avatar_4.jpg',
    status: 'active',
    progress: 67,
    revenue: '$95,000',
    deadline: '2024-04-10',
    type: 'AI/ML',
  },
  {
    id: '5',
    name: 'DevOps Pipeline',
    client: 'StartupXYZ',
    avatar: '/assets/images/avatar/avatar_5.jpg',
    status: 'planning',
    progress: 23,
    revenue: '$38,000',
    deadline: '2024-05-15',
    type: 'DevOps',
  },
];

const TEAM_DATA = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    role: 'Full Stack Developer',
    avatar: '/assets/images/avatar/avatar_6.jpg',
    status: 'online',
    projects: 5,
    performance: 94,
    experience: '3 years',
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    role: 'UI/UX Designer',
    avatar: '/assets/images/avatar/avatar_7.jpg',
    status: 'busy',
    projects: 3,
    performance: 87,
    experience: '2 years',
  },
  {
    id: '3',
    name: 'Lê Minh Cường',
    role: 'DevOps Engineer',
    avatar: '/assets/images/avatar/avatar_8.jpg',
    status: 'online',
    projects: 4,
    performance: 96,
    experience: '5 years',
  },
  {
    id: '4',
    name: 'Phạm Thu Dung',
    role: 'Data Scientist',
    avatar: '/assets/images/avatar/avatar_9.jpg',
    status: 'offline',
    projects: 2,
    performance: 89,
    experience: '4 years',
  },
];

// ----------------------------------------------------------------------

export default function EpsilonDataTables() {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('projects');

  const table = useTable({
    defaultOrderBy: 'progress',
    defaultOrder: 'desc',
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'review':
        return 'warning';
      case 'completed':
        return 'info';
      case 'planning':
        return 'default';
      default:
        return 'default';
    }
  };

  const getOnlineStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return '#4caf50';
      case 'busy':
        return '#ff9800';
      case 'offline':
        return '#f44336';
      default:
        return '#9e9e9e';
    }
  };

  const renderHeader = (
    <Stack spacing={5} sx={{ textAlign: 'center', mb: { xs: 12, md: 16 } }}>
      <m.div variants={varFade().inUp}>
        <Typography
          variant="overline"
          sx={{
            color: 'primary.main',
            fontWeight: 700,
            fontSize: '0.875rem',
            letterSpacing: 1.5,
          }}
        >
          DATA MANAGEMENT
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 800,
            fontSize: { xs: '2rem', md: '3rem' },
            lineHeight: 1.3,
            color: 'text.primary',
            mb: 3,
          }}
        >
          Project & Team
          <br />
          <Box component="span" sx={{ color: 'primary.main' }}>
            Management Dashboard
          </Box>
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button
            variant={activeTab === 'projects' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('projects')}
            startIcon={<Iconify icon="eva:folder-outline" />}
            sx={{ minWidth: 140 }}
          >
            Projects
          </Button>
          <Button
            variant={activeTab === 'team' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('team')}
            startIcon={<Iconify icon="eva:people-outline" />}
            sx={{ minWidth: 140 }}
          >
            Team Members
          </Button>
        </Stack>
      </m.div>
    </Stack>
  );

  const renderProjectsTable = (
    <m.div variants={varFade().inUp}>
      <Card
        sx={{
          backgroundColor: 'background.paper',
          border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
          boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Active Projects
          </Typography>

          <Stack direction="row" spacing={2} alignItems="center">
            <TextField select size="small" value="all" sx={{ minWidth: 120 }}>
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="review">Review</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </TextField>

            <Button variant="contained" startIcon={<Iconify icon="eva:plus-outline" />}>
              New Project
            </Button>
          </Stack>
        </Stack>

        <TableContainer>
          <Table>
            <TableHeadCustom
              order={table.order}
              orderBy={table.orderBy}
              headLabel={TABLE_HEAD}
              onSort={table.onSort}
            />

            <TableBody>
              {PROJECTS_DATA.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar alt={row.client} src={row.avatar} sx={{ width: 40, height: 40 }} />
                      <Stack>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {row.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {row.type}
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {row.client}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={row.status}
                      color={getStatusColor(row.status)}
                      size="small"
                      sx={{ textTransform: 'capitalize', fontWeight: 600 }}
                    />
                  </TableCell>

                  <TableCell>
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {row.progress}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={row.progress}
                        sx={{
                          height: 6,
                          borderRadius: 1,
                          backgroundColor: alpha(theme.palette.primary.main, 0.12),
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 1,
                            backgroundColor: theme.palette.primary.main,
                          },
                        }}
                      />
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.main' }}>
                      {row.revenue}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {row.deadline}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <IconButton size="small">
                      <Iconify icon="eva:more-vertical-outline" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePaginationCustom
          count={PROJECTS_DATA.length}
          page={table.page}
          rowsPerPage={table.rowsPerPage}
          onPageChange={table.onChangePage}
          onRowsPerPageChange={table.onChangeRowsPerPage}
        />
      </Card>
    </m.div>
  );

  const renderTeamTable = (
    <m.div variants={varFade().inUp}>
      <Card
        sx={{
          backgroundColor: 'background.paper',
          border: `1px solid ${alpha(theme.palette.grey[300], 0.2)}`,
          boxShadow: `0 8px 32px ${alpha(theme.palette.grey[900], 0.08)}`,
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Team Members
          </Typography>

          <Stack direction="row" spacing={2} alignItems="center">
            <TextField select size="small" value="all" sx={{ minWidth: 120 }}>
              <MenuItem value="all">All Members</MenuItem>
              <MenuItem value="online">Online</MenuItem>
              <MenuItem value="busy">Busy</MenuItem>
              <MenuItem value="offline">Offline</MenuItem>
            </TextField>

            <Button variant="contained" startIcon={<Iconify icon="eva:person-add-outline" />}>
              Add Member
            </Button>
          </Stack>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Member</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Projects</TableCell>
                <TableCell>Performance</TableCell>
                <TableCell>Experience</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {TEAM_DATA.map((member) => (
                <TableRow key={member.id} hover>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Box sx={{ position: 'relative' }}>
                        <Avatar
                          alt={member.name}
                          src={member.avatar}
                          sx={{ width: 40, height: 40 }}
                        />
                        <Box
                          sx={{
                            position: 'absolute',
                            bottom: -2,
                            right: -2,
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            backgroundColor: getOnlineStatusColor(member.status),
                            border: `2px solid ${theme.palette.background.paper}`,
                          }}
                        />
                      </Box>
                      <Stack>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {member.name}
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {member.role}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={member.status}
                      size="small"
                      sx={{
                        textTransform: 'capitalize',
                        fontWeight: 600,
                        backgroundColor: alpha(getOnlineStatusColor(member.status), 0.12),
                        color: getOnlineStatusColor(member.status),
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {member.projects}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {member.performance}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={member.performance}
                        sx={{
                          height: 6,
                          borderRadius: 1,
                          backgroundColor: alpha(theme.palette.success.main, 0.12),
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 1,
                            backgroundColor: theme.palette.success.main,
                          },
                        }}
                      />
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {member.experience}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <IconButton size="small">
                      <Iconify icon="eva:more-vertical-outline" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePaginationCustom
          count={TEAM_DATA.length}
          page={table.page}
          rowsPerPage={table.rowsPerPage}
          onPageChange={table.onChangePage}
          onRowsPerPageChange={table.onChangeRowsPerPage}
        />
      </Card>
    </m.div>
  );

  return (
    <Box
      sx={{
        py: { xs: 20, md: 32 },
        backgroundColor: alpha(theme.palette.grey[100], 0.4),
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container component={MotionViewport} maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {renderHeader}

        {activeTab === 'projects' ? renderProjectsTable : renderTeamTable}
      </Container>
    </Box>
  );
}
