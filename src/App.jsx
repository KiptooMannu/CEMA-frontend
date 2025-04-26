// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider, useDispatch } from 'react-redux';
import { store } from '../store';
import { checkAuth } from './features/authSlice';
import Layout from './components/Layout';
import Login from './pages/login/Login';
import Register from './pages/register/Register';
import Clients from './pages/Clients';
import Programs from './pages/Programs';
import Enrollments from './pages/Enrollments';
import ProtectedRoute from './components/ProtectedRoute';
// import './styles/main.scss';

const AuthChecker = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  return children;
};

const AppContent = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/clients" element={<Clients />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/enrollments" element={<Enrollments />} />
            <Route path="/" element={<Clients />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <AuthChecker>
        <AppContent />
      </AuthChecker>
    </Provider>
  );
};

export default App;