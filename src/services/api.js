import axios from 'axios';

const API_URL = 'http://localhost:8082/TP4_JPA_REST/rest/persons';

// Configuration axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Service pour les personnes
const PersonService = {
  // Récupérer toutes les personnes
  getAll: async () => {
    try {
      const response = await api.get('/');
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération:', error);
      throw error;
    }
  },

  // Récupérer une personne par ID
  getById: async (id) => {
    try {
      const response = await api.get(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de la personne ${id}:`, error);
      throw error;
    }
  },

  // Créer une nouvelle personne
  create: async (person) => {
    try {
      const response = await api.post('/', person);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la création:', error);
      throw error;
    }
  },

  // Mettre à jour une personne
  update: async (id, person) => {
    try {
      const response = await api.put(`/${id}`, person);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de ${id}:`, error);
      throw error;
    }
  },

  // Supprimer une personne
  delete: async (id) => {
    try {
      await api.delete(`/${id}`);
      return true;
    } catch (error) {
      console.error(`Erreur lors de la suppression de ${id}:`, error);
      throw error;
    }
  },
};

export default PersonService;