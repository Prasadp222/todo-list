// src/App.js

import React, { useState, useEffect } from 'react';
import './App.css';

// The backend URL
const API_URL = 'http://127.0.0.1:5000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputText, setInputText] = useState('');

  // Function to fetch tasks from the backend
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/api/tasks`);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // useEffect hook to fetch tasks when the component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  // Function to handle adding a new task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return; // Don't add empty tasks

    try {
      const response = await fetch(`${API_URL}/api/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });
      const newTask = await response.json();
      setTasks([...tasks, newTask]); // Add new task to the list
      setInputText(''); // Clear the input box
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  // Function to handle deleting a task
  const handleDeleteTask = async (taskId) => {
    try {
      await fetch(`${API_URL}/api/tasks/${taskId}`, {
        method: 'DELETE',
      });
      // Filter out the deleted task from the state
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>To-Do List 📝</h1>
        <form onSubmit={handleAddTask} className="task-input-form">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Add a new task..."
          />
          <button type="submit">Add Task</button>
        </form>
        <ul className="task-list">
          {tasks.map(task => (
            <li key={task.id}>
              <span>{task.text}</span>
              <button onClick={() => handleDeleteTask(task.id)} className="delete-btn">
                🗑️
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;