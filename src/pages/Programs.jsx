import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPrograms, addProgram } from '../features/programSlice';
import ProgramForm from '../components/ProgramForm';

const Programs = () => {
  const dispatch = useDispatch();
  const { items: programs, status, error } = useSelector((state) => state.programs);

  useEffect(() => {
    dispatch(fetchPrograms());
  }, [dispatch]);

  const handleAddProgram = (programData) => {
    dispatch(addProgram(programData));
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Health Programs</h1>
      </div>

      <div className="content-grid">
        <div className="form-section">
          <h2>Create New Program</h2>
          <ProgramForm onSubmit={handleAddProgram} />
        </div>

        <div className="list-section">
          <h2>Available Programs</h2>
          {status === 'loading' && <div>Loading programs...</div>}
          {error && <div className="error">{error}</div>}
          
          <div className="card-grid">
            {programs.map((program) => (
              <div key={program.id} className="program-card">
                <h3>{program.name}</h3>
                <p>{program.description}</p>
                <p>Status: {program.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Programs;