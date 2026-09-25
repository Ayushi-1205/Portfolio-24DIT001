import React, { useState, useEffect } from 'react';

function TaskForm({ onSubmit, initialData = null, onCancel = null }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [priority, setPriority] = useState('Medium');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setCompleted(initialData.completed || false);
      setPriority(initialData.priority || 'Medium');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSubmit({
      title,
      description,
      completed,
      priority
    });
    
    if (!initialData) {
      setTitle('');
      setDescription('');
      setCompleted(false);
      setPriority('Medium');
    }
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '4px'
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <input 
        type="text" 
        placeholder="Task Title" 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        required 
        style={{ padding: '8px' }}
      />
      <textarea 
        placeholder="Task Description" 
        value={description} 
        onChange={e => setDescription(e.target.value)} 
        style={{ padding: '8px' }}
      />
      
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <label>
          <input 
            type="checkbox" 
            checked={completed} 
            onChange={e => setCompleted(e.target.checked)} 
          /> Completed
        </label>
        
        <label>
          Priority:
          <select value={priority} onChange={e => setPriority(e.target.value)} style={{ marginLeft: '5px', padding: '4px' }}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button type="submit" style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {initialData ? 'Update Task' : 'Create Task'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} style={{ padding: '8px 16px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
