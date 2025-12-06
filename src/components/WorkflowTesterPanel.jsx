import React, { useState } from 'react';
import { simulateWorkflow } from '../api/simulateApi';

export default function WorkflowTesterPanel({ nodes, edges, onClose }) {
  const [errors, setErrors] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  function validate() {
    const errs = [];
    const start = nodes.filter(n=>n.type==='start');
    const end = nodes.filter(n=>n.type==='end');
    if (start.length !== 1) errs.push('Workflow must have exactly 1 Start node.');
    if (end.length < 1) errs.push('Workflow must have at least 1 End node.');

    // connections check
    nodes.forEach(n=>{
      const incoming = edges.filter(e=>e.target===n.id);
      const outgoing = edges.filter(e=>e.source===n.id);
      if (n.type !== 'start' && incoming.length===0) errs.push(`${n.data.label} has no incoming`);
      if (n.type !== 'end' && outgoing.length===0) errs.push(`${n.data.label} has no outgoing`);
    });

    return errs;
  }

  async function run() {
    const v = validate();
    setErrors(v);
    if (v.length) return;
    setLoading(true);
    try {
      const res = await simulateWorkflow({ workflowId: 'wf_1', nodes, edges });
      setLogs(res.executedSteps || []);
    } catch (err) {
      setErrors([err.message]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ position:'absolute', right:0, top:0, width:380, height:'100%', background:'#fff', borderLeft:'1px solid #ddd', padding:16, overflow:'auto' }}>
      <h3>Workflow Tester</h3>
      {errors.length>0 && <div style={{background:'#fee', border:'1px solid #f99', padding:8, marginBottom:8}}><ul>{errors.map((e,i)=><li key={i}>{e}</li>)}</ul></div>}
      <button onClick={run} style={{padding:'8px 12px', background:'#2563eb', color:'#fff', border:'none', borderRadius:6}}>{loading? 'Running...':'Run Simulation'}</button>

      <div style={{marginTop:12}}>
        <h4>Execution Log</h4>
        {logs.length===0 && <div style={{color:'#666'}}>No logs yet.</div>}
        {logs.map((l,i)=>(
          <div key={i} style={{border:'1px solid #eee', padding:8, marginBottom:8, borderRadius:6}}>
            <strong>{l.title}</strong>
            <div style={{fontSize:12, color:'#666'}}>Node: {l.nodeId} — Step {l.step}</div>
            <div style={{color: l.status==='success'?'#16a34a':'#b91c1c'}}>{l.status}</div>
            <div>{l.message}</div>
          </div>
        ))}
      </div>

      <div style={{marginTop:12}}>
        <button onClick={onClose} style={{padding:'8px 12px'}}>Close</button>
      </div>
    </div>
  );
}