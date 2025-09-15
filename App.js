import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css';

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>✅ ToDo App with Redux</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
