import React from 'react';
import { Handle, Position } from 'reactflow';

export default function EndNode({ data }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, background: '#e74c3c', color: '#fff', minWidth: 120 }}>
      <div style={{ fontWeight: 700 }}>{data.label || 'End'}</div>
      <Handle type="target" position={Position.Top} />
    </div>
  );
}