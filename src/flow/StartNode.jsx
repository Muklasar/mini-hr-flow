import React from 'react';
import { Handle, Position } from 'reactflow';

export default function StartNode({ data }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, background: '#2ecc71', color: '#fff', minWidth: 120 }}>
      <div style={{ fontWeight: 700 }}>{data.label || 'Start'}</div>
      <div style={{ fontSize: 12 }}>{data.description}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}