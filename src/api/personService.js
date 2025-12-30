import axios from "axios";

const API_URL = "http://localhost:8082/TP4_JPA_REST/rest/persons";

export const getAllPersons = () => axios.get(API_URL);

export const createPerson = (person) =>
  axios.post(API_URL, person);

export const updatePerson = (person) =>
  axios.put(`${API_URL}/${person.id}`, person);

export const deletePerson = (id) =>
  axios.delete(`${API_URL}/${id}`);
