import React from 'react';
import { nanoid } from 'nanoid';

export default function Sidebar({ onAddNode }) {
  return (
    <div style={{ width: 220, height: '100%', background: '#f4f4f4', padding: 16, borderRight: '1px solid #ddd' }}>
      <h3 style={{ marginTop: 0 }}>Add Node</h3>

      <div style={{ display: 'grid', gap: 8 }}>
        <button className='sidebar-btn' onClick={() => onAddNode('start')}>Start Node</button>
        <button className='sidebar-btn' onClick={() => onAddNode('task')}>Task Node</button>
        <button className='sidebar-btn' onClick={() => onAddNode('approval')}>Approval Node</button>
        <button className='sidebar-btn' onClick={() => onAddNode('automated')}>Automated Step</button>
        <button className='sidebar-btn' onClick={() => onAddNode('end')}>End Node</button>
      </div>
    </div>
  );
}