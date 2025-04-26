// src/components/Layout.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/authSlice';

const Layout = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="app-container">
      <header className="app-header">
        <nav>
          <Link to="/clients">Clients</Link>
          <Link to="/programs">Programs</Link>
          <Link to="/enrollments">Enrollments</Link>
          {user && (
            <button onClick={() => dispatch(logout())} className="logout-btn">
              Logout ({user.username})
            </button>
          )}
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;