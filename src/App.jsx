import React from 'react';
import WorkflowDesigner from './components/WorkflowDesigner';
import './styles/workflow.css';

export default function App(){
  return (
    <div style={{height: '100vh', width: '100vw'}}>
      <WorkflowDesigner />
    </div>
  );
}