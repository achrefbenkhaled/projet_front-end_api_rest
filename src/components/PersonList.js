import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Fade,
  Tooltip,
  Avatar
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";

function PersonList({ persons, onDelete, onEdit }) {
  if (persons.length === 0) {
    return (
      <Fade in={true} timeout={500}>
        <Card
          elevation={8}
          sx={{
            borderRadius: 3,
            background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
            textAlign: "center",
            py: 6
          }}
        >
          <CardContent>
            <PeopleIcon sx={{ fontSize: 80, color: "#dc2626", mb: 2, opacity: 0.5 }} />
            <Typography variant="h5" sx={{ color: "#dc2626", mb: 1 }} gutterBottom>
              No persons found
            </Typography>
            <Typography variant="body2" sx={{ color: "#999" }}>
              Add a new person using the form above
            </Typography>
          </CardContent>
        </Card>
      </Fade>
    );
  }

  return (
    <Fade in={true} timeout={500}>
      <Card
        elevation={8}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          background: "white"
        }}
      >
        <Box
          sx={{
            background: "linear-gradient(135deg, #000000 0%, #dc2626 100%)",
            p: 2,
            display: "flex",
            alignItems: "center",
            gap: 2
          }}
        >
          <PeopleIcon sx={{ color: "white", fontSize: 32 }} />
          <Typography variant="h5" sx={{ color: "white", fontWeight: 600 }}>
            Persons List
          </Typography>
          <Chip
            label={`${persons.length} ${persons.length === 1 ? "person" : "persons"}`}
            sx={{
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              color: "white",
              fontWeight: 600,
              ml: "auto"
            }}
          />
        </Box>

        <TableContainer component={Paper} elevation={0}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "#f8f9fa",
                  "& th": {
                    fontWeight: 700,
                    color: "#495057",
                    borderBottom: "2px solid #dee2e6"
                  }
                }}
              >
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Age</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {persons.map((person, index) => (
                <TableRow
                  key={person.id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "#f8f9fa",
                      transform: "scale(1.01)",
                      transition: "all 0.2s ease"
                    },
                    transition: "all 0.2s ease",
                    animation: `fadeIn 0.3s ease-out ${index * 0.1}s both`
                  }}
                >
                  <TableCell>
                    <Chip
                      label={person.id}
                      size="small"
                      sx={{
                        backgroundColor: "#dc2626",
                        color: "white",
                        fontWeight: 600
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          backgroundColor: "#dc2626",
                          fontSize: 14
                        }}
                      >
                        {person.name.charAt(0).toUpperCase()}
                      </Avatar>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {person.name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={`${person.age} years`}
                      variant="outlined"
                      sx={{
                        borderColor: "#dc2626",
                        color: "#dc2626"
                      }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                      <Tooltip title="Edit" arrow>
                        <IconButton
                          onClick={() => onEdit(person)}
                          sx={{
                            color: "#dc2626",
                            "&:hover": {
                              backgroundColor: "rgba(220, 38, 38, 0.1)",
                              transform: "scale(1.1)"
                            },
                            transition: "all 0.2s ease"
                          }}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete" arrow>
                        <IconButton
                          onClick={() => onDelete(person.id)}
                          sx={{
                            color: "#e74c3c",
                            "&:hover": {
                              backgroundColor: "rgba(231, 76, 60, 0.1)",
                              transform: "scale(1.1)"
                            },
                            transition: "all 0.2s ease"
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Fade>
  );
}

export default PersonList;
