import React from 'react';
import { AppBar, Toolbar, Typography, Box, Chip } from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import ApiIcon from '@mui/icons-material/Api';

const Header = ({ personCount }) => {
  return (
    <AppBar 
      position="static" 
      sx={{ 
        mb: 3, 
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(220, 38, 38, 0.95) 100%)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <Toolbar sx={{ py: 1.5 }}>
        <GroupsIcon sx={{ mr: 2, fontSize: 32, color: 'white' }} />
        
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: 700, color: 'white' }}>
            Gestion des Personnes
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.75rem' }}>
            Application React avec API REST JAX-RS/JPA
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          <Chip
            icon={<ApiIcon sx={{ color: 'white !important' }} />}
            label={`${personCount} ${personCount === 1 ? 'personne' : 'personnes'}`}
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              fontWeight: 600,
              '& .MuiChip-icon': {
                color: 'white'
              }
            }}
          />
          <Chip
            label="Tomcat 9.0"
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              color: 'white',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              fontSize: '0.7rem',
              height: '24px'
            }}
            size="small"
          />
          <Chip
            label="MySQL 8.0"
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              color: 'white',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              fontSize: '0.7rem',
              height: '24px'
            }}
            size="small"
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;