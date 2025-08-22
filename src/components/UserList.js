import React, { useState, useEffect } from "react";

const calculateAge = (dob) => {
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

const UserList = ({ users, onDelete, onUpdate }) => {
  const [searchText, setSearchText] = useState(""); // CHANGE: removed filterType
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [editRowId, setEditRowId] = useState(null);
  const [editData, setEditData] = useState(null); // CHANGE: null instead of {}

  useEffect(() => {
    setFilteredUsers(users);
  }, [users]);

  useEffect(() => {
    const lowerSearch = searchText.toLowerCase();
    const filtered = users.filter(user => {
      if (!searchText) return true;
      return (
        user.firstName.toLowerCase().includes(lowerSearch) ||
        user.lastName.toLowerCase().includes(lowerSearch) ||
        user.subjects.some(s => s.toLowerCase().includes(lowerSearch))
      );
    });
    setFilteredUsers(filtered);
  }, [searchText, users]); 

  const handleEdit = (user) => {
    setEditRowId(user.id);
    setEditData({ ...user }); 
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleSubjectChange = (index, value) => {
    const updatedSubjects = [...editData.subjects];
    updatedSubjects[index] = value;
    setEditData({ ...editData, subjects: updatedSubjects });
  };

  const handleSave = () => {
    onUpdate(editData);
    setEditRowId(null);
    setEditData(null); 
  };

  return (
    <div className="record-section">
      <h2>Users List</h2>

      
      <div style={{ display: "flex", marginBottom: 10 }}>
        <input
          type="text"
          placeholder="Search by name or subject"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ flex: 1 }}
        />
      </div>

      {filteredUsers.length === 0 ? (
        <p>No matching users found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Age</th>
              <th>Subjects</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  {editRowId === user.id ? (
                    <input
                      name="firstName"
                      value={editData?.firstName || ""}
                      onChange={handleEditChange}
                      className="table-input" 
                    />
                  ) : (
                    user.firstName
                  )}
                </td>
                <td>
                  {editRowId === user.id ? (
                    <input
                      name="lastName"
                      value={editData?.lastName || ""}
                      onChange={handleEditChange}
                      className="table-input"
                    />
                  ) : (
                    user.lastName
                  )}
                </td>
                <td>{calculateAge(user.dob)}</td>
                <td>
                  {editRowId === user.id ? (
                    editData.subjects.map((subject, idx) => (
                      <input
                        key={idx}
                        value={subject}
                        onChange={(e) => handleSubjectChange(idx, e.target.value)}
                        className="table-input"
                        style={{ marginBottom: 4 }}
                      />
                    ))
                  ) : (
                    user.subjects.join(", ")
                  )}
                </td>
                <td>
                  {editRowId === user.id ? (
                    <button className="btn-edit" onClick={handleSave}>Save</button>
                  ) : (
                    <>
                      <button className="btn-edit" onClick={() => handleEdit(user)}>Edit</button>{" "}
                      <button className="btn-delete" onClick={() => onDelete(user.id)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserList;
