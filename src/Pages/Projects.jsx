import React, { useEffect, useState, Suspense } from "react";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import ConfirmDialog from "../components/ConfirmDialog";
import OperationStatus from "../components/OperationStatus";
import LoadingFallback from "../components/LoadingFallback";
import Navbar from "../components/Navbar";
import { lazyWithDelay } from "../utils/lazyWithDelay";
import { getTasks, createTask, updateTask, deleteTask, login, register, getMe, setToken, clearToken } from "../lib/api";

const LazyPerformanceChart = lazyWithDelay(
  () => import("../components/LazyPerformanceChart"),
  300
);

function Projects() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const [editingTask, setEditingTask] = useState(null);
  
  const [deleteConfirmTask, setDeleteConfirmTask] = useState(null);
  
  const [statusMessage, setStatusMessage] = useState(null);
  const [statusType, setStatusType] = useState(null);

  const showStatus = (message, type = 'success') => {
    setStatusMessage(message);
    setStatusType(type);
  };

  const checkAuth = async () => {
    try {
      const userData = await getMe();
      setUser(userData);
      fetchAllTasks();
    } catch (err) {
      setUser(null);
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();

    const handleAuthFailure = () => {
      setUser(null);
      setTasks([]);
      showStatus('Session expired. Please log in again.', 'error');
    };

    window.addEventListener('auth-failed', handleAuthFailure);
    return () => window.removeEventListener('auth-failed', handleAuthFailure);
  }, []);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (authMode === 'login') {
        const data = await login(email, password);
        setToken(data.token);
        await checkAuth();
        showStatus('Logged in successfully');
      } else {
        await register(email, password);
        setAuthMode('login');
        showStatus('Registration successful. Please log in.');
        setLoading(false);
      }
      setEmail('');
      setPassword('');
    } catch (err) {
      showStatus(err.message || 'Authentication failed', 'error');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearToken();
    setUser(null);
    setTasks([]);
    showStatus('Logged out successfully');
  };

  const fetchAllTasks = () => {
    setLoading(true);
    setError(false);
    getTasks()
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  };

  const handleCreateTask = async (taskData) => {
    const tempId = Date.now().toString();
    const optimisticTask = { ...taskData, tempId, isOptimistic: true };
    
    // Optimistic UI Update
    setTasks(prev => [...prev, optimisticTask]);

    try {
      const response = await createTask(taskData);
      // Replace optimistic task with real task from server
      setTasks(prev => prev.map(t => t.tempId === tempId ? response.task : t));
      showStatus('Task created successfully');
    } catch (err) {
      // Rollback optimistic task
      setTasks(prev => prev.filter(t => t.tempId !== tempId));
      if (err.message !== 'Unauthorized') showStatus('Failed to create task', 'error');
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const response = await updateTask(editingTask._id, taskData);
      setTasks(prev => prev.map(t => t._id === editingTask._id ? response.task : t));
      setEditingTask(null);
      showStatus('Task updated successfully');
    } catch (err) {
      if (err.message !== 'Unauthorized') showStatus('Failed to update task', 'error');
    }
  };

  const confirmDelete = (task) => {
    setDeleteConfirmTask(task);
  };

  const executeDelete = async () => {
    const taskToDelete = deleteConfirmTask;
    setDeleteConfirmTask(null);
    try {
      await deleteTask(taskToDelete._id);
      setTasks(prev => prev.filter(t => t._id !== taskToDelete._id));
      showStatus('Task deleted successfully');
    } catch (err) {
      if (err.message !== 'Unauthorized') showStatus('Failed to delete task', 'error');
    }
  };

  if (loading && !user && tasks.length === 0) {
    return (
      <section>
        <h2>Task Management</h2>
        <Loading />
        <p>Loading...</p>
      </section>
    );
  }

  return (
    <section>
      <Navbar />
      <h2>Task Management</h2>
      
      <OperationStatus 
        message={statusMessage} 
        type={statusType} 
        onClose={() => setStatusMessage(null)} 
      />

      {!user ? (
        <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>{authMode === 'login' ? 'Login' : 'Register'}</h3>
          <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
              style={{ padding: '8px' }}
            />
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
              style={{ padding: '8px' }}
            />
            <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              {authMode === 'login' ? 'Login' : 'Register'}
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '15px' }}>
            {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
            >
              {authMode === 'login' ? 'Register' : 'Login'}
            </button>
          </p>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <p style={{ margin: 0 }}>Logged in as: <strong>{user.email}</strong></p>
            <button onClick={handleLogout} style={{ padding: '6px 12px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Logout
            </button>
          </div>

          {error ? (
            <div>
              <p>Failed to load tasks.</p>
              <ErrorMessage retry={fetchAllTasks} />
            </div>
          ) : (
            <>
              {editingTask ? (
                <div>
                  <h3>Edit Task</h3>
                  <TaskForm 
                    initialData={editingTask} 
                    onSubmit={handleUpdateTask} 
                    onCancel={() => setEditingTask(null)} 
                  />
                </div>
              ) : (
                <div>
                  <h3>Create New Task</h3>
                  <TaskForm onSubmit={handleCreateTask} />
                </div>
              )}

              {loading ? (
                <Loading />
              ) : (
                <>
                  <h3>Tasks</h3>
                  <TaskList 
                    tasks={tasks} 
                    onEdit={(task) => { setEditingTask(task); window.scrollTo(0, 0); }} 
                    onDelete={confirmDelete} 
                  />

                  <Suspense fallback={<LoadingFallback message="Loading performance analytics chart..." />}>
                    <LazyPerformanceChart tasks={tasks} />
                  </Suspense>
                </>
              )}
            </>
          )}

          <ConfirmDialog 
            isOpen={!!deleteConfirmTask} 
            taskTitle={deleteConfirmTask?.title} 
            onConfirm={executeDelete} 
            onCancel={() => setDeleteConfirmTask(null)} 
          />
        </>
      )}
    </section>
  );
}

export default Projects;