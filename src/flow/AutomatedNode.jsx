import React from 'react';
import { Handle, Position } from 'reactflow';

export default function AutomatedNode({ data }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, background: '#8e44ad', color: '#fff', minWidth: 160 }}>
      <div style={{ fontWeight: 700 }}>{data.label || 'Automated'}</div>
      <div style={{ fontSize: 12 }}>{data.config?.action}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}