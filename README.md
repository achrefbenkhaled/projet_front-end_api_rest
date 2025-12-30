# TP4_JPA_REST – API REST Java & Frontend React

Ce projet est une application CRUD développée en Java (JPA et Jersey) et déployée sur Apache Tomcat.
Un frontend React consomme l’API REST à l’aide d’Axios.
Toute la logique métier est gérée côté serveur.

---

## 🚀 Technologies utilisées

- Java EE (JPA, Jersey)
- Apache Tomcat 9
- Maven
- React
- Axios
- MySQL (ou autre base relationnelle)

---

## 📡 API REST

URL de base :
http://localhost:8082/TP4_JPA_REST/rest/persons



### Endpoints

| Méthode | Endpoint | Description |
|--------|---------|------------|
| GET | /persons | Récupérer toutes les personnes |
| GET | /persons/{id} | Récupérer une personne par ID |
| POST | /persons | Ajouter une personne |
| PUT | /persons/{id} | Mettre à jour une personne |
| DELETE | /persons/{id} | Supprimer une personne |

---

## ▶️ Lancer le projet

### Backend (Tomcat)
1. Exécuter :
mvn clean package


2. Copier `target/TP4_JPA_REST.war` dans le dossier `webapps` de Tomcat
3. Démarrer Tomcat
4. Tester :
http://localhost:8082/TP4_JPA_REST/rest/persons



### Frontend (React)
1. Installer les dépendances :
npm install

2. Lancer l’application :
npm start


3. Ouvrir :
http://localhost:3000

yaml
Copy code

---

## 🔐 CORS
La gestion de CORS est effectuée côté serveur à l’aide d’un filtre Servlet.

---

## 👤 Auteur
**ACHREF BENKHALED**  
**Mohamed Amjed HOUSSEINI** 
Étudiant en Génie Logiciel  

---
