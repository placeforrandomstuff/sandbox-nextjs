"use client";

import { useState, useEffect } from "react";

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function TaskTracker() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("brutalist_tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error("Failed to parse tasks from localStorage");
      }
    }
    setIsLoaded(true);
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("brutalist_tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      text: newTaskText.trim(),
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setNewTaskText("");
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  if (!isLoaded) return null; // Prevent hydration mismatch

  return (
    <div style={{ marginTop: '2rem' }}>
      <form 
        onSubmit={addTask} 
        style={{ 
          display: 'flex', 
          gap: '1rem', 
          marginBottom: '2rem' 
        }}
      >
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="ENTER NEW TASK..."
          style={{
            flex: 1,
            padding: '1rem',
            border: '4px solid #000000',
            fontSize: '1.25rem',
            fontFamily: 'inherit',
            fontWeight: 'bold',
            boxSizing: 'border-box'
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: '#ec4899', // hot pink
            color: '#ffffff',
            padding: '1rem 2rem',
            border: '4px solid #000000',
            fontSize: '1.25rem',
            fontWeight: '900',
            cursor: 'pointer',
            boxShadow: '4px 4px 0px 0px #000000',
            textTransform: 'uppercase'
          }}
        >
          ADD
        </button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {tasks.length === 0 ? (
          <div style={{ 
            padding: '2rem', 
            backgroundColor: '#e5e7eb', 
            border: '4px dashed #000000',
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: '1.25rem'
          }}>
            NO TASKS FOUND. START TYPING.
          </div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task.id} 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                backgroundColor: task.completed ? '#d1d5db' : '#ffffff', // gray when done
                border: '4px solid #000000',
                boxShadow: '4px 4px 0px 0px #000000',
                transition: 'all 0.1s'
              }}
            >
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  flex: 1,
                  cursor: 'pointer'
                }}
                onClick={() => toggleTask(task.id)}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  border: '4px solid #000000',
                  backgroundColor: task.completed ? '#10b981' : '#ffffff', // green when checked
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {task.completed && (
                    <span style={{ color: '#ffffff', fontWeight: '900', fontSize: '1rem' }}>X</span>
                  )}
                </div>
                <span style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: 'bold',
                  textDecoration: task.completed ? 'line-through' : 'none',
                  opacity: task.completed ? 0.6 : 1,
                  wordBreak: 'break-word'
                }}>
                  {task.text}
                </span>
              </div>
              
              <button 
                onClick={() => deleteTask(task.id)}
                style={{
                  backgroundColor: '#ef4444', // red
                  color: '#ffffff',
                  border: '4px solid #000000',
                  padding: '0.5rem 1rem',
                  fontWeight: '900',
                  cursor: 'pointer',
                  marginLeft: '1rem'
                }}
              >
                DEL
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
