import React from 'react';
import { Box, Typography, Link } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import GitHubIcon from '@mui/icons-material/GitHub';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        py: 3,
        px: 2,
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.2) 0%, rgba(220, 38, 38, 0.15) 100%)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(220, 38, 38, 0.3)',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1
      }}
    >
      <Typography variant="body2" sx={{ color: '#495057', fontWeight: 500, mb: 1 }}>
        <CodeIcon sx={{ verticalAlign: 'middle', mr: 1, fontSize: 18, color: '#dc2626' }} />
        TP4 - Services Web REST avec JPA - 3ème Année LI
      </Typography>
      
      <Typography variant="caption" sx={{ color: '#6c757d', display: 'block', mb: 1.5 }}>
        Technologies utilisées: React.js • JAX-RS (Jersey) • JPA/Hibernate • MySQL • Tomcat 9
      </Typography>
      
      <Box sx={{ mt: 1, display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Link
          href="http://localhost:8082/TP4_JPA_REST/rest/persons"
          target="_blank"
          rel="noopener"
          sx={{
            color: '#667eea',
            textDecoration: 'none',
            fontWeight: 500,
            '&:hover': {
              color: '#764ba2',
              textDecoration: 'underline'
            },
            transition: 'all 0.2s ease'
          }}
        >
          🔗 API Endpoint
        </Link>
        <Link
          href="http://localhost:8082/"
          target="_blank"
          rel="noopener"
          sx={{
            color: '#667eea',
            textDecoration: 'none',
            fontWeight: 500,
            '&:hover': {
              color: '#764ba2',
              textDecoration: 'underline'
            },
            transition: 'all 0.2s ease'
          }}
        >
          🐱 Tomcat Manager
        </Link>
      </Box>
    </Box>
  );
};

export default Footer;