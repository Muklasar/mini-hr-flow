import React, { useEffect, useState } from 'react';

export default function NodeConfigPanel({ node, updateNode, onClose }) {
  const [config, setConfig] = useState(node.data.config || {});
  const [label, setLabel] = useState(node.data.label || '');

  useEffect(() => {
    setConfig(node.data.config || {});
    setLabel(node.data.label || '');
  }, [node]);

  function save() {
    const updated = {...node, data: {...node.data, label, config}};
    updateNode(updated);
    onClose();
  }

  return (
    <div style={{ position: 'absolute', right: 0, top: 0, width: 320, height: '100%', background: '#fff', borderLeft: '1px solid #ddd', padding: 16, overflow: 'auto' }}>
      <h3>Edit {node.type}</h3>

      <label>Label</label>
      <input value={label} onChange={(e)=>setLabel(e.target.value)} style={{width:'100%', padding:8, marginBottom:12}} />

      {node.type === 'start' && (
        <>
          <label>Start metadata (JSON)</label>
          <textarea value={JSON.stringify(config || {}, null, 2)} onChange={(e)=>{ try{ setConfig(JSON.parse(e.target.value)) }catch{} }} style={{width:'100%',height:120}} />
        </>
      )}

      {node.type === 'task' && (
        <>
          <label>Title</label>
          <input value={config.title||''} onChange={(e)=>setConfig({...config, title:e.target.value})} style={{width:'100%', padding:8, marginBottom:8}} />
          <label>Description</label>
          <textarea value={config.description||''} onChange={(e)=>setConfig({...config, description:e.target.value})} style={{width:'100%', height:80}} />
          <label>Assignee</label>
          <input value={config.assignee||''} onChange={(e)=>setConfig({...config, assignee:e.target.value})} style={{width:'100%', padding:8, marginBottom:8}} />
          <label>Due Date</label>
          <input type='date' value={config.dueDate||''} onChange={(e)=>setConfig({...config, dueDate:e.target.value})} style={{width:'100%', padding:8}} />
        </>
      )}

      {node.type === 'approval' && (
        <>
          <label>Approver Role</label>
          <input value={config.role||''} onChange={(e)=>setConfig({...config, role:e.target.value})} style={{width:'100%', padding:8, marginBottom:8}} />
          <label>Auto-approve threshold (number)</label>
          <input type='number' value={config.threshold||0} onChange={(e)=>setConfig({...config, threshold: Number(e.target.value)})} style={{width:'100%', padding:8}} />
        </>
      )}

      {node.type === 'automated' && (
        <>
          <label>Action</label>
          <select value={config.action||''} onChange={(e)=>setConfig({...config, action:e.target.value})} style={{width:'100%', padding:8}}>
            <option value=''>Select</option>
            <option value='send_email'>Send Email</option>
            <option value='generate_doc'>Generate Document</option>
          </select>
          <label>Params (JSON)</label>
          <textarea value={JSON.stringify(config.params||{}, null, 2)} onChange={(e)=>{ try{ setConfig({...config, params: JSON.parse(e.target.value)}) }catch{} }} style={{width:'100%',height:120}} />
        </>
      )}

      {node.type === 'end' && (
        <>
          <label>End message</label>
          <input value={config.message||''} onChange={(e)=>setConfig({...config, message:e.target.value})} style={{width:'100%', padding:8, marginBottom:8}} />
          <label><input type='checkbox' checked={config.summary||false} onChange={(e)=>setConfig({...config, summary: e.target.checked})} /> Enable summary</label>
        </>
      )}

      <div style={{marginTop:12}}>
        <button onClick={save} style={{padding:'8px 12px', background:'#16a34a', color:'#fff', border:'none', borderRadius:6}}>Save</button>
        <button onClick={onClose} style={{padding:'8px 12px', marginLeft:8}}>Cancel</button>
      </div>
    </div>
  );
}