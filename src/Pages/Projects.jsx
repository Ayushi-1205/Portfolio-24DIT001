import React, { useEffect, useState } from "react";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import ConfirmDialog from "../components/ConfirmDialog";
import OperationStatus from "../components/OperationStatus";
import { getTasks, createTask, updateTask, deleteTask } from "../lib/api";

function Projects() {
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

  useEffect(() => {
    fetchAllTasks();
  }, []);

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
      showStatus('Failed to create task', 'error');
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const response = await updateTask(editingTask._id, taskData);
      setTasks(prev => prev.map(t => t._id === editingTask._id ? response.task : t));
      setEditingTask(null);
      showStatus('Task updated successfully');
    } catch (err) {
      showStatus('Failed to update task', 'error');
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
      showStatus('Failed to delete task', 'error');
    }
  };

  if (loading) {
    return (
      <section>
        <h2>Task Management</h2>
        <Loading />
        <p>Loading tasks...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h2>Task Management</h2>
        <p>Failed to load tasks.</p>
        <ErrorMessage retry={fetchAllTasks} />
      </section>
    );
  }

  return (
    <section>
      <h2>Task Management</h2>
      
      <OperationStatus 
        message={statusMessage} 
        type={statusType} 
        onClose={() => setStatusMessage(null)} 
      />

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

      <h3>Tasks</h3>
      <TaskList 
        tasks={tasks} 
        onEdit={(task) => { setEditingTask(task); window.scrollTo(0, 0); }} 
        onDelete={confirmDelete} 
      />

      <ConfirmDialog 
        isOpen={!!deleteConfirmTask} 
        taskTitle={deleteConfirmTask?.title} 
        onConfirm={executeDelete} 
        onCancel={() => setDeleteConfirmTask(null)} 
      />
    </section>
  );
}

export default Projects;