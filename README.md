# HR Workflow Designer

A mini low-code workflow builder designed for HR teams to create automation workflows such as onboarding, leave approvals, and document verification.  
Built using **React**, **React Flow**, and **MSW** for mock backend APIs.

---

## 1. Project Purpose

The goal of this project is to evaluate the candidate’s ability to:

- Architect a modular frontend system  
- Design a visual workflow builder  
- Handle graph-based data structures  
- Build dynamic forms and state isolation  
- Integrate a mock API layer  
- Validate workflow logic  
- Simulate workflow execution  

---

## 2. High-Level Architecture

src/
├── components/ → UI building blocks
│ ├── WorkflowDesigner.jsx
│ ├── Sidebar.jsx
│ ├── NodeConfigPanel.jsx
│ ├── WorkflowTesterPanel.jsx
│ └── nodes/ → Node renderers for React Flow
├── context/
│ └── WorkflowContext.jsx → Central workflow state (nodes, edges, selected node)
├── api/
│ ├── automations.js
│ └── simulate.js
├── mocks/ → MSW mock API layer
│ ├── browser.js
│ └── handlers.js
├── hooks/
│ └── useNodeConfig.js → Dynamic node config logic
├── styles/ → Optional CSS
├── App.jsx
└── index.js



---

## 3. Core Features

- Workflow Canvas (React Flow)  
- Node Configuration Panel  
- Workflow Testing Panel  
- Mock API Layer (MSW)  

---

## 4. Data Models

**Node Structure:**
```json
{
  "id": "start-1",
  "type": "start",
  "position": { "x": 100, "y": 150 },
  "data": { "title": "Start", "metadata": {} }
}



Edge Structure:

{
  "id": "e1-2",
  "source": "start-1",
  "target": "task-2",
  "type": "default"
}


Workflow JSON (sent to /simulate):

{
  "nodes": [...],
  "edges": [...]
}

5. How to Run

Install dependencies:

npm install


Setup MSW:

npx msw init public/ --save


Start the app:

npm start

6. Assumptions

Only one Start Node is allowed

Workflow must end with at least one End Node

Cycles are not permitted (linear flows only)

Automated node actions are fetched from /automations

No backend is required; workflow stays in memory

/simulate returns mock logs only

Focus is on architecture and reasoning, not styling

7. Future Enhancements

Versioning workflows

Saving workflows to backend

Multiple conditions (branching flows)

Parallel tasks

Keyboard shortcuts (delete, undo/redo)

Export/Import workflow JSON

Role-based access control for nodes

