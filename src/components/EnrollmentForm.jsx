import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const EnrollmentForm = ({ clients, programs, onSubmit }) => {
  const { user } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    clientId: '',
    programId: '',
    status: 'active',
    notes: '',
    createdBy: user?.id
  });

  const [availablePrograms, setAvailablePrograms] = useState([]);

  useEffect(() => {
    if (formData.clientId) {
      // Filter programs the client isn't already enrolled in
      setAvailablePrograms(programs);
    } else {
      setAvailablePrograms([]);
    }
  }, [formData.clientId, programs]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.clientId || !formData.programId) {
      alert('Please select both client and program');
      return;
    }
    onSubmit(formData);
    setFormData({
      clientId: '',
      programId: '',
      status: 'active',
      notes: '',
      createdBy: user?.id
    });
  };

  return (
    <form onSubmit={handleSubmit} className="enrollment-form">
      <div className="form-group">
        <label>Client *</label>
        <select
          name="clientId"
          value={formData.clientId}
          onChange={handleChange}
          required
        >
          <option value="">Select Client</option>
          {clients.map(client => (
            <option key={client.id} value={client.id}>
              {client.firstName} {client.lastName} ({client.id})
            </option>
          ))}
        </select>
      </div>
      
      <div className="form-group">
        <label>Program *</label>
        <select
          name="programId"
          value={formData.programId}
          onChange={handleChange}
          required
          disabled={!formData.clientId}
        >
          <option value="">Select Program</option>
          {availablePrograms.map(program => (
            <option key={program.id} value={program.id}>
              {program.name} ({program.status})
            </option>
          ))}
        </select>
      </div>
      
      {user?.role === 'admin' && (
        <div className="form-group">
          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="dropped">Dropped</option>
          </select>
        </div>
      )}
      
      <div className="form-group">
        <label>Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="2"
          maxLength={500}
        />
      </div>
      
      <button 
        type="submit" 
        className="btn-primary"
        disabled={!formData.clientId || !formData.programId}
      >
        Enroll Client
      </button>
    </form>
  );
};

export default EnrollmentForm;