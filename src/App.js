import React, { useEffect, useState } from "react";
import { Container, Box } from "@mui/material";
import PersonList from "./components/PersonList";
import PersonForm from "./components/PersonForm";
import Header from "./components/Header";
import Footer from "./components/Footer";
import {
  getAllPersons,
  createPerson,
  updatePerson,
  deletePerson
} from "./api/personService";
import "./App.css";

function App() {
  const [persons, setPersons] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);

  const loadPersons = () => {
    getAllPersons().then(res => setPersons(res.data));
  };

  useEffect(() => {
    loadPersons();
  }, []);

  const handleSave = (person) => {
    if (person.id) {
      updatePerson(person).then(loadPersons);
    } else {
      createPerson(person).then(loadPersons);
    }
    setSelectedPerson(null);
  };

  const handleDelete = (id) => {
    deletePerson(id).then(loadPersons);
  };

  const handleCancel = () => {
    setSelectedPerson(null);
  };

  return (
    <Box className="app-container">
      <Header personCount={persons.length} />
      
      <Container maxWidth="lg" className="main-content">
        <PersonForm
          selectedPerson={selectedPerson}
          onSave={handleSave}
          onCancel={handleCancel}
        />

        <PersonList
          persons={persons}
          onDelete={handleDelete}
          onEdit={setSelectedPerson}
        />
      </Container>

      <Footer />
    </Box>
  );
}

export default App;
