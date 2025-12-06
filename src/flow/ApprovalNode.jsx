import React from 'react';
import { Handle, Position } from 'reactflow';

export default function ApprovalNode({ data }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, background: '#f39c12', color: '#fff', minWidth: 160 }}>
      <div style={{ fontWeight: 700 }}>{data.label || 'Approval'}</div>
      <div style={{ fontSize: 12 }}>{data.config?.role}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}