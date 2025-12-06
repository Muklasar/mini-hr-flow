import { rest } from 'msw';
import { automations } from './data';

export const handlers = [
  rest.get('/automations', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(automations));
  }),

  rest.post('/simulate', async (req, res, ctx) => {
    const body = await req.json();
    // simple simulated execution: return nodes in order with status
    const steps = (body.nodes || []).map((n, i) => ({
      nodeId: n.id,
      title: n.data?.label || n.type,
      status: 'success',
      message: `${n.type} executed`,
      step: i+1
    }));
    return res(ctx.status(200), ctx.json({
      workflowId: body.workflowId || 'wf_001',
      executedSteps: steps,
      summary: 'Mock simulation complete'
    }));
  })
];