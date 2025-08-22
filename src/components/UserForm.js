// UserForm.js
import React, { useState } from 'react';

const UserForm = ({ onAddUser }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    subjects: ['']
  });

  // Handle text input changes
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle subject input changes
  const handleSubjectChange = (index, value) => {
    const updatedSubjects = [...formData.subjects];
    updatedSubjects[index] = value;
    setFormData({ ...formData, subjects: updatedSubjects });
  };

  // Add a new subject input field
  const addSubjectField = () => {
    setFormData({ ...formData, subjects: [...formData.subjects, ''] });
  };

  // Submit form data to parent component
  const handleSubmit = (e) => {
    e.preventDefault();
    onAddUser(formData);
    setFormData({
      firstName: '',
      lastName: '',
      dob: '',
      subjects: ['']
    });
  };

  return (
    <div className='form-section'>
      <h2>Enter User</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleInputChange} required />
        <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleInputChange} required />
        <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} required />

        <label>Subjects:</label>
        {formData.subjects.map((subject, index) => (
          <div key={index} className='subject-input'>
            <input
              type='text'
              value={subject}
              onChange={(e) => handleSubjectChange(index, e.target.value)}
              placeholder='Subject Name'
              required
            />
            {index === formData.subjects.length - 1 && (
              <button
                type='button'
                className='add-subject-btn'
                onClick={addSubjectField}>
                +
              </button>
            )}
          </div>
        ))}

        <button type='submit' className='submit-btn'>Submit</button>
      </form>
    </div>
  );
};

export default UserForm;