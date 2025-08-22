import React, { useEffect, useState } from 'react';
import './App.css';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

function App() {
  // Initialize directly from localStorage
  const [users, setUsers] = useState(() => {
    const storedUsers = localStorage.getItem('users');
    return storedUsers ? JSON.parse(storedUsers) : [];
  });

  // Save to localStorage whenever users change
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const addUser = (userData) => {
    const newUser = {
      ...userData,
      id: users.length + 1,
    };
    setUsers([...users, newUser]);
  };

    const deleteUser = (id) => {
    const updatedUsers = users.filter(user => user.id !== id);
      // .map((user, index) => ({ ...user, id: index + 1 }));
    setUsers(updatedUsers);
  };

  const updateUser = (updatedUser) => {
    const updatedList = users.map(user =>
      user.id === updatedUser.id ? updatedUser : user
    );
    setUsers(updatedList);
  };

  return (
    <div className='container'>
      <UserForm onAddUser={addUser} />
      <UserList users={users} onDelete={deleteUser} onUpdate={updateUser} />
    </div>
  );
}

export default App;
