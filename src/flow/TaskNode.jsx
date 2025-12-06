import React from 'react';
import { Handle, Position } from 'reactflow';

export default function TaskNode({ data }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, background: '#3498db', color: '#fff', minWidth: 160 }}>
      <div style={{ fontWeight: 700 }}>{data.label || 'Task'}</div>
      <div style={{ fontSize: 12 }}>{data.config?.description}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}