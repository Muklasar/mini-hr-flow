import React, { useCallback, useRef, useState, useMemo } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';

import Sidebar from './Sidebar';
import NodeConfigPanel from './NodeConfigPanel';
import WorkflowTesterPanel from './WorkflowTesterPanel';

import StartNode from '../flow/StartNode';
import TaskNode from '../flow/TaskNode';
import ApprovalNode from '../flow/ApprovalNode';
import AutomatedNode from '../flow/AutomatedNode';
import EndNode from '../flow/EndNode';

export default function WorkflowDesigner() {
  const wrapperRef = useRef(null);
  const nodeTypes = useMemo(() => ({
    start: StartNode,
    task: TaskNode,
    approval: ApprovalNode,
    automated: AutomatedNode,
    end: EndNode
  }), []);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const [selectedNode, setSelectedNode] = useState(null);
  const [showTester, setShowTester] = useState(false);

  const onConnect = useCallback((params) => {
    setEdges((eds) => addEdge({...params, animated: true, markerEnd: { type: MarkerType.Arrow }}, eds));
  }, [setEdges]);

  const onAddNode = useCallback((type) => {
    // default position center-ish
    const id = `${type}_${+new Date()}`;
    const newNode = {
      id,
      type,
      position: { x: 250, y: 80 + nodes.length * 70 },
      data: { label: `${type.toUpperCase()} NODE`, config: {} }
    };
    setNodes((nds) => nds.concat(newNode));
  }, [nodes, setNodes]);

  const onDrop = useCallback((event) => {
    event.preventDefault();
    const type = event.dataTransfer.getData('application/reactflow');
    if (!type) return;
    const bounds = wrapperRef.current.getBoundingClientRect();
    const position = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    const id = `${type}_${+new Date()}`;
    const newNode = { id, type, position, data: { label: `${type.toUpperCase()} NODE`, config: {} } };
    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

  const onDragOver = useCallback((e)=>{ e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }, []);

  const onNodeClick = useCallback((_, node) => setSelectedNode(node), []);

  return (
    <ReactFlowProvider>
      <div style={{ display:'flex', height:'100%' }}>
        <Sidebar onAddNode={onAddNode} />
        <div ref={wrapperRef} style={{ flex:1 }}>
          <div className='reactflow-wrapper' style={{ height:'100%' }}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              nodeTypes={nodeTypes}
              onDrop={onDrop}
              onDragOver={onDragOver}
              fitView
            >
              <MiniMap />
              <Background />
              <Controls />
            </ReactFlow>
          </div>
        </div>

        {selectedNode && (
          <NodeConfigPanel node={selectedNode} updateNode={(u)=> setNodes((nds)=> nds.map(n=> n.id===u.id?u:n))} onClose={()=>setSelectedNode(null)} />
        )}

        {showTester && (
          <WorkflowTesterPanel nodes={nodes} edges={edges} onClose={()=>setShowTester(false)} />
        )}

        <button onClick={()=>setShowTester(true)} style={{ position:'absolute', right: 24, bottom:24, padding:'10px 14px', background:'#4f46e5', color:'#fff', border:'none', borderRadius:8 }}>Test Workflow</button>
      </div>
    </ReactFlowProvider>
  );
}