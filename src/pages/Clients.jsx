import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchClients, addClient } from '../features/ClientSlice';
import ClientForm from '../components/ClientForm';

const Clients = () => {
  const dispatch = useDispatch();
  const { items: clients, status, error } = useSelector((state) => state.clients);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchClients(searchQuery));
  }, [dispatch, searchQuery]);

  const handleAddClient = (clientData) => {
    dispatch(addClient(clientData));
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Client Management</h1>
        <input
          type="text"
          placeholder="Search clients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="content-grid">
        <div className="form-section">
          <h2>Register New Client</h2>
          <ClientForm onSubmit={handleAddClient} />
        </div>

        <div className="list-section">
          <h2>Client List</h2>
          {status === 'loading' && <div>Loading clients...</div>}
          {error && <div className="error">{error}</div>}
          
          <div className="card-grid">
            {clients.map((client) => (
              <div key={client.id} className="client-card">
                <Link to={`/clients/${client.id}`}>
                  <h3>{client.firstName} {client.lastName}</h3>
                  <p>Phone: {client.phone}</p>
                  <p>Email: {client.email}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;