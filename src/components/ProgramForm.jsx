import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const ProgramForm = ({ onSubmit }) => {
  const { user } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'active',
    createdBy: user?.id // Automatically set from logged-in user
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      name: '',
      description: '',
      status: 'active',
      createdBy: user?.id
    });
  };

  return (
    <form onSubmit={handleSubmit} className="program-form">
      <div className="form-group">
        <label>Program Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          maxLength={255}
        />
      </div>
      
      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          maxLength={1000}
        />
      </div>
      
      {user?.role === 'admin' && (
        <div className="form-group">
          <label>Status *</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      )}
      
      <button type="submit" className="btn-primary">
        Create Health Program
      </button>
    </form>
  );
};

export default ProgramForm;