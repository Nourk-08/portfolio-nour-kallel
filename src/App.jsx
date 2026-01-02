import './App.css';
import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Layout from './Pages/Layout.jsx';
import Hero from './components/Accueil/Hero.jsx';
import About from './components/Accueil/About.jsx';
import Experience from './components/Accueil/Experience.jsx';
import ProjectsPublic from './components/Accueil/ProjectsPublic.jsx'; 
import ContactForm from './components/Formulaire/FormulaireG6.jsx';
import ProjectDetails from './components/Accueil/ProjectDetails.jsx';
import ProjectsList from './components/Accueil/ProjectList.jsx';

import NotFound from './NotFound.jsx';

import LayoutAdmin from './Pages/LayoutAdmin.jsx';
import ProtectedRoute from './Pages/Admin/ProtectedRoute.jsx';
import AdminDashboard from './Pages/Admin/Dashboard.jsx';
import AdminUsers from './Pages/Admin/Users.jsx';
import AdminProjects from './Pages/Admin/ProjectsAdmin.jsx'; 
import AdminAnalytics from './Pages/Admin/Analytics.jsx';
import AdminSettings from './Pages/Admin/Settings.jsx';
import AdminFormSubmissions from './Pages/Admin/AdminFormSubmissions.jsx'

import Login from './Pages/Admin/login.jsx';
import Logout from './Pages/Admin/Logout.jsx';

function App() {
  const location = useLocation();

  // State pour la connexion dynamique
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(Boolean(token));
  }, [location]); // Met à jour à chaque changement de route

  return (
    <Routes>

      {/* Routes publiques */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Hero />} />
        <Route path="about" element={<About />} />
        <Route path="experience" element={<Experience />} />
        <Route path="contactform" element={<ContactForm />} />
        {/* CORRECTION : Une seule route pour les projets */}
        <Route path="projects">
          <Route index element={<ProjectsPublic />} />
          <Route path=":id" element={<ProjectDetails />} />
        </Route>
      </Route>

      {/* Auth routes */}
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/admin" replace /> : <Login />
        }
      />
      <Route
        path="/logout"
        element={<Logout setIsAuthenticated={setIsAuthenticated} />}
      />

      {/* Admin routes protégées */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute
            isAllowed={isAuthenticated}
            redirectPath="/login"
          >
            <LayoutAdmin />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="forms" element={<AdminFormSubmissions />} />

      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;