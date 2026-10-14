import React, { useState, useEffect } from 'react';
import { generateTaskDescription } from '../lib/api';

function TaskForm({ onSubmit, initialData = null, onCancel = null }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [priority, setPriority] = useState('Medium');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiGenerated, setAiGenerated] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setCompleted(initialData.completed || false);
      setPriority(initialData.priority || 'Medium');
    }
  }, [initialData]);

  const handleGenerateDescription = async () => {
    if (!title.trim()) {
      setAiError('Please enter a task title first.');
      return;
    }

    setIsGenerating(true);
    setAiError('');

    try {
      const res = await generateTaskDescription(title.trim());
      if (res && res.description) {
        setDescription(res.description);
        setAiGenerated(true);
        if (res.fallback) {
          setAiError('AI generation service is currently unavailable. A default placeholder has been provided for manual editing.');
        }
      }
    } catch (err) {
      console.error('Error generating AI description:', err);
      setAiError(err.message || 'AI generation service is currently unavailable. Please enter the description manually.');
    } finally {
      setIsGenerating(false);
    }
  };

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
      setAiGenerated(false);
      setAiError('');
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
        onChange={e => {
          setTitle(e.target.value);
          if (aiError) setAiError('');
        }} 
        required 
        style={{ padding: '8px' }}
      />
      <textarea 
        placeholder="Task Description" 
        value={description} 
        onChange={e => setDescription(e.target.value)} 
        style={{ padding: '8px', minHeight: '80px' }}
      />

      {/* Practical 13: AI Generation Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={handleGenerateDescription}
            disabled={isGenerating}
            style={{
              padding: '6px 14px',
              background: isGenerating ? '#6c757d' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isGenerating ? 'not-allowed' : 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            {isGenerating ? 'Generating description...' : 'Generate Description'}
          </button>
          {isGenerating && (
            <span style={{ fontSize: '13px', color: '#666', fontStyle: 'italic' }}>
              Generating description...
            </span>
          )}
        </div>

        {aiError && (
          <div style={{ color: '#dc3545', fontSize: '12px', background: '#ffe6e6', padding: '6px 10px', borderRadius: '4px' }}>
            {aiError}
          </div>
        )}

        {aiGenerated && (
          <div style={{ color: '#495057', fontSize: '12px', background: '#f8f9fa', padding: '6px 10px', borderRadius: '4px', borderLeft: '3px solid #28a745' }}>
            AI-generated suggestion: Please review and edit the description before saving.
          </div>
        )}
      </div>
      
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
