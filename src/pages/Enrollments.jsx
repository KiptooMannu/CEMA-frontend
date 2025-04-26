import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEnrollments, addEnrollment} from '../features/enrollmentSlice';
import EnrollmentForm from '../components/EnrollmentForm';

const Enrollments = () => {
  const dispatch = useDispatch();
  const { items: clients } = useSelector((state) => state.clients);
  const { items: programs } = useSelector((state) => state.programs);
  const { byClientId, status, error } = useSelector((state) => state.enrollments);
  const [selectedClient, setSelectedClient] = useState('');

  useEffect(() => {
    if (selectedClient) {
      dispatch(fetchEnrollments(selectedClient));
    }
  }, [dispatch, selectedClient]);

  const handleEnrollClient = (enrollmentData) => {
    dispatch(addEnrollment(enrollmentData));
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Client Enrollments</h1>
      </div>

      <div className="content-grid">
        <div className="form-section">
          <h2>Enroll Client</h2>
          <EnrollmentForm 
            clients={clients} 
            programs={programs} 
            onSubmit={handleEnrollClient} 
          />
        </div>

        <div className="list-section">
          <h2>Current Enrollments</h2>
          <div className="filter-controls">
            <select
              value={selectedClient}
              onChange={(e) => setSelectedClient(e.target.value)}
            >
              <option value="">Select a client...</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.firstName} {client.lastName}
                </option>
              ))}
            </select>
          </div>

          {status === 'loading' && <div>Loading enrollments...</div>}
          {error && <div className="error">{error}</div>}
          
          <div className="card-grid">
            {selectedClient && byClientId[selectedClient]?.map((enrollment) => (
              <div key={enrollment.id} className="enrollment-card">
                <h3>
                  {clients.find(c => c.id === enrollment.clientId)?.firstName} in 
                  {programs.find(p => p.id === enrollment.programId)?.name}
                </h3>
                <p>Status: {enrollment.status}</p>
                <p>Enrolled: {new Date(enrollment.enrolledAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enrollments;