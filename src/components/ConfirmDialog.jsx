import React from 'react';

function ConfirmDialog({ isOpen, taskTitle, onConfirm, onCancel }) {
  if (!isOpen) return null;

  const overlayStyle = {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  };

  const modalStyle = {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    maxWidth: '400px',
    width: '90%',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  };

  const buttonStyle = {
    margin: '0 10px',
    padding: '8px 16px',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '4px'
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3 style={{ marginTop: 0, color: '#333' }}>Confirm Delete</h3>
        <p style={{ color: '#555' }}>Are you sure you want to delete task "{taskTitle}"?</p>
        <div style={{ marginTop: '20px' }}>
          <button 
            style={{ ...buttonStyle, backgroundColor: '#e0e0e0', color: '#333' }} 
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            style={{ ...buttonStyle, backgroundColor: '#dc3545', color: '#fff' }} 
            onClick={onConfirm}
          >
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
