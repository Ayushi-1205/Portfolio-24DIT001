import React from 'react';

function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks || tasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  const listStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  };

  const itemStyle = (completed, isOptimistic) => ({
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    backgroundColor: completed ? '#f8f9fa' : '#fff',
    opacity: isOptimistic ? 0.6 : 1,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  });

  return (
    <div style={listStyle}>
      {tasks.map((task) => (
        <div key={task._id || task.tempId} style={itemStyle(task.completed, task.isOptimistic)}>
          <div>
            <h3 style={{ margin: '0 0 5px 0', textDecoration: task.completed ? 'line-through' : 'none', color: '#333' }}>
              {task.title} {task.isOptimistic && '(Pending...)'}
            </h3>
            <p style={{ margin: '0 0 5px 0', color: '#666' }}>{task.description}</p>
            <small style={{ color: '#888' }}>Priority: {task.priority || 'medium'}</small>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={() => onEdit(task)} 
              disabled={task.isOptimistic}
              style={{ padding: '5px 10px', background: '#ffc107', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Edit
            </button>
            <button 
              onClick={() => onDelete(task)} 
              disabled={task.isOptimistic}
              style={{ padding: '5px 10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
