import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
  Grid,
  Fade,
  Paper
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

function PersonForm({ selectedPerson, onSave, onCancel }) {
  const [person, setPerson] = useState({ name: "", age: "" });

  useEffect(() => {
    if (selectedPerson) {
      setPerson(selectedPerson);
    } else {
      setPerson({ name: "", age: "" });
    }
  }, [selectedPerson]);

  const handleChange = (e) => {
    setPerson({
      ...person,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(person);
    setPerson({ name: "", age: "" });
  };

  const handleCancel = () => {
    setPerson({ name: "", age: "" });
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <Fade in={true} timeout={500}>
      <Card 
        elevation={8}
        sx={{
          mb: 4,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: 3,
          overflow: "hidden"
        }}
      >
        <Box
          sx={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            p: 2,
            display: "flex",
            alignItems: "center",
            gap: 2
          }}
        >
          {person.id ? (
            <EditIcon sx={{ color: "white", fontSize: 32 }} />
          ) : (
            <PersonAddIcon sx={{ color: "white", fontSize: 32 }} />
          )}
          <Typography variant="h5" sx={{ color: "white", fontWeight: 600 }}>
            {person.id ? "Update Person" : "Add New Person"}
          </Typography>
        </Box>

        <CardContent sx={{ p: 3, backgroundColor: "white" }}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={5}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={person.name}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      "&:hover fieldset": {
                        borderColor: "#dc2626",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#dc2626",
                      },
                    },
                  }}
                  placeholder="Enter person's name"
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Age"
                  name="age"
                  type="number"
                  value={person.age}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  inputProps={{ min: 1, max: 150 }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      "&:hover fieldset": {
                        borderColor: "#dc2626",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#dc2626",
                      },
                    },
                  }}
                  placeholder="Enter age"
                />
              </Grid>

              <Grid item xs={12} md={3}>
                <Box sx={{ display: "flex", gap: 1, height: "100%" }}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    startIcon={<SaveIcon />}
                    sx={{
                      borderRadius: 2,
                      py: 1.5,
                      background: "linear-gradient(135deg, #000000 0%, #dc2626 100%)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #1a1a1a 0%, #ef4444 100%)",
                        transform: "translateY(-2px)",
                        boxShadow: 6,
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    {person.id ? "Update" : "Add"}
                  </Button>
                  {person.id && (
                    <Button
                      variant="outlined"
                      onClick={handleCancel}
                      startIcon={<CancelIcon />}
                      sx={{
                        borderRadius: 2,
                        py: 1.5,
                        borderColor: "#dc2626",
                        color: "#dc2626",
                        "&:hover": {
                          borderColor: "#ef4444",
                          backgroundColor: "rgba(220, 38, 38, 0.1)",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Fade>
  );
}

export default PersonForm;
